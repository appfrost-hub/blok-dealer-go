#include "GeelWorld.h"
#include "ProceduralMeshComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "Misc/FileHelper.h"
#include "Misc/Paths.h"
#include "Dom/JsonObject.h"
#include "Serialization/JsonReader.h"
#include "Serialization/JsonSerializer.h"
#include "EngineUtils.h"
#include "Algo/Reverse.h"
#include "Engine/StaticMesh.h"

namespace
{
	// een stuk geometrie met een kleur (wordt per kaartvak een sectie)
	struct FBuf
	{
		TArray<FVector> V; TArray<int32> T; TArray<FVector> N; TArray<FVector2D> UV;
		// driehoek aan beide kanten zichtbaar, normaal volgens de UE-regel
		void Tri(const FVector& A, const FVector& B, const FVector& C, bool Both = true)
		{
			const FVector Nn = FVector::CrossProduct(B - C, A - C).GetSafeNormal();
			Add(A, B, C, Nn);
			if (Both) Add(A, C, B, -Nn);
		}
		void Add(const FVector& A, const FVector& B, const FVector& C, const FVector& Nn)
		{
			const int32 I = V.Num();
			V.Add(A); V.Add(B); V.Add(C);
			for (int k = 0; k < 3; k++) { N.Add(Nn); T.Add(I + k); }
			UV.Add(FVector2D(A.X, A.Y) / 400.0); UV.Add(FVector2D(B.X, B.Y) / 400.0); UV.Add(FVector2D(C.X, C.Y) / 400.0);
		}
		void Quad(const FVector& A, const FVector& B, const FVector& C, const FVector& D, bool Both = true) { Tri(A, B, C, Both); Tri(A, C, D, Both); }
		// vlak dat naar boven kijkt (alleen van boven zichtbaar)
		void Up(const FVector& A, FVector B, FVector C)
		{
			if (FVector::CrossProduct(B - C, A - C).Z < 0) Swap(B, C);
			Add(A, B, C, FVector::UpVector);
		}
		void UpQuad(const FVector& A, const FVector& B, const FVector& C, const FVector& D) { Up(A, B, C); Up(A, C, D); }
	};

	TArray<FVector2D> ReadPoly(const TArray<TSharedPtr<FJsonValue>>& Arr)
	{
		TArray<FVector2D> Out;
		for (int32 i = 0; i + 1 < Arr.Num(); i += 2) Out.Add(FVector2D(Arr[i]->AsNumber(), Arr[i + 1]->AsNumber()));
		if (Out.Num() > 3 && Out[0].Equals(Out.Last(), 0.01)) Out.Pop();
		return Out;
	}

	double Area(const TArray<FVector2D>& P)
	{
		double A = 0; for (int32 i = 0; i < P.Num(); i++) { const FVector2D& a = P[i]; const FVector2D& b = P[(i + 1) % P.Num()]; A += a.X * b.Y - b.X * a.Y; }
		return A * 0.5;
	}

	// oorknippen: veelhoek in driehoeken (indexen)
	TArray<int32> Triangulate(const TArray<FVector2D>& In)
	{
		TArray<int32> Out; const int32 N = In.Num(); if (N < 3) return Out;
		TArray<int32> Idx; for (int32 i = 0; i < N; i++) Idx.Add(i);
		if (Area(In) < 0) Algo::Reverse(Idx);
		auto Cross = [](const FVector2D& a, const FVector2D& b, const FVector2D& c) { return (b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X); };
		int32 Guard = 0;
		while (Idx.Num() > 3 && Guard++ < N * N)
		{
			bool Cut = false;
			for (int32 i = 0; i < Idx.Num(); i++)
			{
				const int32 a = Idx[(i + Idx.Num() - 1) % Idx.Num()], b = Idx[i], c = Idx[(i + 1) % Idx.Num()];
				if (Cross(In[a], In[b], In[c]) <= 1e-9) continue;
				bool Inside = false;
				for (int32 k : Idx)
				{
					if (k == a || k == b || k == c) continue;
					if (Cross(In[a], In[b], In[k]) >= 0 && Cross(In[b], In[c], In[k]) >= 0 && Cross(In[c], In[a], In[k]) >= 0) { Inside = true; break; }
				}
				if (Inside) continue;
				Out.Add(a); Out.Add(b); Out.Add(c); Idx.RemoveAt(i); Cut = true; break;
			}
			if (!Cut) break;
		}
		if (Idx.Num() == 3) { Out.Add(Idx[0]); Out.Add(Idx[1]); Out.Add(Idx[2]); }
		else for (int32 i = 1; i + 1 < Idx.Num(); i++) { Out.Add(Idx[0]); Out.Add(Idx[i]); Out.Add(Idx[i + 1]); } // terugval: waaier
		return Out;
	}

	float Hash(int32 I, int32 S) { const float X = FMath::Sin(I * 127.1f + S * 311.7f) * 43758.5453f; return X - FMath::FloorToFloat(X); }
}

AGeelWorld::AGeelWorld()
{
	PrimaryActorTick.bCanEverTick = false;
	RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Root"));
}

AGeelWorld* AGeelWorld::Get(const UObject* Ctx)
{
	if (!Ctx || !Ctx->GetWorld()) return nullptr;
	for (TActorIterator<AGeelWorld> It(Ctx->GetWorld()); It; ++It) return *It;
	return nullptr;
}

UMaterialInterface* AGeelWorld::Mat(const FLinearColor& C)
{
	static UMaterialInterface* Base = nullptr;
	if (!Base) Base = LoadObject<UMaterialInterface>(nullptr, TEXT("/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial"));
	UMaterialInstanceDynamic* M = UMaterialInstanceDynamic::Create(Base, this);
	M->SetVectorParameterValue(TEXT("Color"), C);
	Mats.Add(M);
	return M;
}

bool AGeelWorld::Build()
{
	FString Txt;
	const FString Path = FPaths::ProjectContentDir() / TEXT("Data/geel_ue.json");
	if (!FFileHelper::LoadFileToString(Txt, *Path)) { UE_LOG(LogTemp, Error, TEXT("Geel: kaart niet gevonden: %s"), *Path); return false; }
	TSharedPtr<FJsonObject> J;
	if (!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Txt), J) || !J.IsValid()) { UE_LOG(LogTemp, Error, TEXT("Geel: kaart onleesbaar")); return false; }

	const TArray<TSharedPtr<FJsonValue>>& Mk = J->GetArrayField(TEXT("markt"));
	Origin = FVector2D(Mk[0]->AsNumber(), Mk[1]->AsNumber());

	// kleuren (zelfde sfeer als de webgame)
	enum { WALL0, WALL1, WALL2, WALL3, ROOF0, ROOF1, ROOF2, ROAD, WALK, GREEN, SQUARE, WATER, CHURCH, LINE, NSEC };
	const FLinearColor Col[NSEC] = {
		FLinearColor(0.42f, 0.28f, 0.22f), FLinearColor(0.55f, 0.50f, 0.44f), FLinearColor(0.32f, 0.22f, 0.18f), FLinearColor(0.62f, 0.60f, 0.56f),
		FLinearColor(0.20f, 0.08f, 0.06f), FLinearColor(0.09f, 0.09f, 0.10f), FLinearColor(0.25f, 0.22f, 0.20f),
		FLinearColor(0.035f, 0.035f, 0.04f), FLinearColor(0.20f, 0.19f, 0.18f), FLinearColor(0.07f, 0.17f, 0.06f), FLinearColor(0.16f, 0.14f, 0.13f),
		FLinearColor(0.02f, 0.06f, 0.10f), FLinearColor(0.50f, 0.45f, 0.34f), FLinearColor(0.7f, 0.7f, 0.65f) };
	const bool Solid[NSEC] = { true, true, true, true, true, true, true, false, false, false, false, false, true, false };
	for (int i = 0; i < NSEC; i++) Mat(Col[i]);

	// kaart in vakken van 200 m, elk vak een eigen mesh (sneller tekenen)
	TMap<FIntPoint, TArray<FBuf>> Cells;
	auto Buf = [&](double X, double Z, int Sec) -> FBuf& {
		const FIntPoint K(FMath::FloorToInt(X / 200.0), FMath::FloorToInt(Z / 200.0));
		TArray<FBuf>* A = Cells.Find(K); if (!A) { A = &Cells.Add(K); A->SetNum(NSEC); }
		return (*A)[Sec];
	};

	// vlakke stukken alleen van boven zichtbaar: richting naar boven forceren
	auto FlatUp = [&](const TArray<FVector2D>& Pg, double Y, int Sec) {
		if (Pg.Num() < 3) return;
		FVector2D C(0, 0); for (auto& v : Pg) C += v; C /= Pg.Num();
		FBuf& B = Buf(C.X, C.Y, Sec);
		const TArray<int32> T = Triangulate(Pg);
		for (int32 i = 0; i + 2 < T.Num(); i += 3) B.Up(P(Pg[T[i]].X, Pg[T[i]].Y, Y), P(Pg[T[i + 1]].X, Pg[T[i + 1]].Y, Y), P(Pg[T[i + 2]].X, Pg[T[i + 2]].Y, Y));
	};
	auto Box = [&](double X0, double Z0, double X1, double Z1, double H, int WallSec, int RoofSec) {
		FBuf& W = Buf((X0 + X1) / 2, (Z0 + Z1) / 2, WallSec);
		const FVector a = P(X0, Z0), b = P(X1, Z0), c = P(X1, Z1), d = P(X0, Z1), up(0, 0, H * 100);
		W.Quad(a, b, b + up, a + up); W.Quad(b, c, c + up, b + up); W.Quad(c, d, d + up, c + up); W.Quad(d, a, a + up, d + up);
		Buf((X0 + X1) / 2, (Z0 + Z1) / 2, RoofSec).UpQuad(a + up, b + up, c + up, d + up);
	};

	// gebouwen: gesloten muren + dak
	int32 BI = 0;
	for (const TSharedPtr<FJsonValue>& BV : J->GetArrayField(TEXT("buildings")))
	{
		const TSharedPtr<FJsonObject> Bo = BV->AsObject();
		const TArray<FVector2D> Pg = ReadPoly(Bo->GetArrayField(TEXT("p")));
		const double H = Bo->GetNumberField(TEXT("h"));
		BI++;
		if (Pg.Num() < 3) continue;
		const bool Church = H >= 16.0;
		const int WS = Church ? CHURCH : WALL0 + int(Hash(BI, 3) * 4) % 4;
		const int RS = Church ? ROOF1 : ROOF0 + int(Hash(BI, 5) * 3) % 3;
		FVector2D C(0, 0); for (auto& v : Pg) C += v; C /= Pg.Num();
		FBuf& W = Buf(C.X, C.Y, WS);
		for (int32 i = 0; i < Pg.Num(); i++)
		{
			const FVector2D& a = Pg[i]; const FVector2D& b = Pg[(i + 1) % Pg.Num()];
			W.Quad(P(a.X, a.Y), P(b.X, b.Y), P(b.X, b.Y, H), P(a.X, a.Y, H));
			// lijst onder het dak en een plint: geeft diepte
			W.Quad(P(a.X, a.Y, H - 0.35), P(b.X, b.Y, H - 0.35), P(b.X, b.Y, H), P(a.X, a.Y, H));
		}
		FlatUp(Pg, H, RS);
		if (Church)
		{
			FVector2D Mn(1e9, 1e9), Mx(-1e9, -1e9); for (auto& v : Pg) { Mn = FVector2D::Min(Mn, v); Mx = FVector2D::Max(Mx, v); }
			if ((Mx.X - Mn.X) * (Mx.Y - Mn.Y) > 900) Box(C.X - 3.5, C.Y - 3.5, C.X + 3.5, C.Y + 3.5, 38, CHURCH, ROOF1);
		}
	}
	// spleten tussen gebouwen: dichte blokken op de hoogte van de buren
	for (const TSharedPtr<FJsonValue>& GV : J->GetArrayField(TEXT("gaps")))
	{
		const TArray<TSharedPtr<FJsonValue>>& G = GV->AsArray();
		const double X = G[0]->AsNumber(), Z = G[1]->AsNumber(), Wd = G[2]->AsNumber(), Ht = G[3]->AsNumber(), H = G[4]->AsNumber();
		Box(X, Z, X + Wd, Z + Ht, H, WALL1, ROOF2);
	}
	// groen, pleinen, water
	for (auto& V : J->GetArrayField(TEXT("green"))) FlatUp(ReadPoly(V->AsArray()), 0.02, GREEN);
	for (auto& V : J->GetArrayField(TEXT("squares"))) FlatUp(ReadPoly(V->AsArray()), 0.03, SQUARE);
	for (auto& V : J->GetArrayField(TEXT("water"))) FlatUp(ReadPoly(V->AsArray()), 0.04, WATER);

	// wegen: stoep (breder) + asfalt + middenlijn, ronde knopen
	auto Strip = [&](const FVector2D& A, const FVector2D& B, double HalfW, double Y, int Sec) {
		const FVector2D D = (B - A).GetSafeNormal(); const FVector2D Nn(-D.Y, D.X);
		const FVector2D a = A + Nn * HalfW, b = B + Nn * HalfW, c = B - Nn * HalfW, d = A - Nn * HalfW;
		Buf((A.X + B.X) / 2, (A.Y + B.Y) / 2, Sec).UpQuad(P(a.X, a.Y, Y), P(b.X, b.Y, Y), P(c.X, c.Y, Y), P(d.X, d.Y, Y));
	};
	auto Disc = [&](const FVector2D& C, double R, double Y, int Sec) {
		FBuf& Bf = Buf(C.X, C.Y, Sec); const int N = 12;
		for (int k = 0; k < N; k++)
		{
			const double a1 = k * 2 * 3.14159265358979 / N, a2 = (k + 1) * 2 * 3.14159265358979 / N;
			Bf.Up(P(C.X, C.Y, Y), P(C.X + FMath::Cos(a1) * R, C.Y + FMath::Sin(a1) * R, Y), P(C.X + FMath::Cos(a2) * R, C.Y + FMath::Sin(a2) * R, Y));
		}
	};
	for (const TSharedPtr<FJsonValue>& RV : J->GetArrayField(TEXT("roads")))
	{
		const TSharedPtr<FJsonObject> Ro = RV->AsObject();
		const TArray<FVector2D> Pts = ReadPoly(Ro->GetArrayField(TEXT("p")));
		const double W = Ro->GetNumberField(TEXT("w"));
		const bool Car = Ro->GetNumberField(TEXT("c")) > 0;
		for (int32 i = 0; i + 1 < Pts.Num(); i++)
		{
			if (Pts[i].Equals(Pts[i + 1], 0.01)) continue;
			if (Car) { Strip(Pts[i], Pts[i + 1], W / 2 + 1.6, 0.05, WALK); CarSegs.Add({ Pts[i], Pts[i + 1], (float)W }); }
			Strip(Pts[i], Pts[i + 1], W / 2, 0.07, Car ? ROAD : WALK);
			if (Car && W > 6) Strip(Pts[i], Pts[i + 1], 0.08, 0.08, LINE);
		}
		for (const FVector2D& Pt : Pts) { if (Car) Disc(Pt, W / 2 + 1.6, 0.05, WALK); Disc(Pt, W / 2, 0.07, Car ? ROAD : WALK); }
	}

	// meshes aanmaken
	int32 NComp = 0;
	for (auto& KV : Cells)
	{
		UProceduralMeshComponent* PM = NewObject<UProceduralMeshComponent>(this);
		PM->bUseAsyncCooking = true;
		PM->SetupAttachment(RootComponent);
		PM->RegisterComponent();
		for (int s = 0; s < NSEC; s++)
		{
			FBuf& B = KV.Value[s]; if (B.V.Num() == 0) continue;
			PM->CreateMeshSection_LinearColor(s, B.V, B.T, B.N, B.UV, TArray<FLinearColor>(), TArray<FProcMeshTangent>(), Solid[s]);
			PM->SetMaterial(s, Mats[s]);
		}
		PM->SetCollisionProfileName(TEXT("BlockAll"));
		NComp++;
	}

	// grond (een groot vlak met botsing)
	{
		const TArray<TSharedPtr<FJsonValue>>& Bb = J->GetArrayField(TEXT("bounds"));
		const double X0 = Bb[0]->AsNumber() - 300, Z0 = Bb[1]->AsNumber() - 300, X1 = Bb[2]->AsNumber() + 300, Z1 = Bb[3]->AsNumber() + 300;
		FBuf G; G.UpQuad(P(X0, Z0), P(X1, Z0), P(X1, Z1), P(X0, Z1));
		UProceduralMeshComponent* PM = NewObject<UProceduralMeshComponent>(this);
		PM->SetupAttachment(RootComponent); PM->RegisterComponent();
		PM->CreateMeshSection_LinearColor(0, G.V, G.T, G.N, G.UV, TArray<FLinearColor>(), TArray<FProcMeshTangent>(), true);
		PM->SetMaterial(0, Mat(FLinearColor(0.09f, 0.12f, 0.07f)));
		PM->SetCollisionProfileName(TEXT("BlockAll"));
	}

	// bomen (instanties: stam + kruin)
	{
		UStaticMesh* Cyl = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
		UStaticMesh* Sph = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere"));
		UInstancedStaticMeshComponent* Trunk = NewObject<UInstancedStaticMeshComponent>(this);
		UInstancedStaticMeshComponent* Crown = NewObject<UInstancedStaticMeshComponent>(this);
		Trunk->SetStaticMesh(Cyl); Crown->SetStaticMesh(Sph);
		Trunk->SetupAttachment(RootComponent); Crown->SetupAttachment(RootComponent);
		Trunk->RegisterComponent(); Crown->RegisterComponent();
		Trunk->SetMaterial(0, Mat(FLinearColor(0.12f, 0.07f, 0.04f))); Crown->SetMaterial(0, Mat(FLinearColor(0.05f, 0.16f, 0.04f)));
		Crown->SetCollisionEnabled(ECollisionEnabled::NoCollision);
		const TArray<TSharedPtr<FJsonValue>>& Tr = J->GetArrayField(TEXT("trees"));
		for (int32 i = 0; i + 1 < Tr.Num(); i += 2)
		{
			const FVector Base = P(Tr[i]->AsNumber(), Tr[i + 1]->AsNumber());
			const float S = 0.8f + Hash(i, 7) * 0.6f;
			Trunk->AddInstance(FTransform(FRotator::ZeroRotator, Base + FVector(0, 0, 150 * S), FVector(0.3f, 0.3f, 3.0f * S)));
			Crown->AddInstance(FTransform(FRotator::ZeroRotator, Base + FVector(0, 0, 380 * S), FVector(3.2f, 3.2f, 3.6f) * S));
		}
	}
	UE_LOG(LogTemp, Log, TEXT("Geel gebouwd: %d vakken, %d wegstukken"), NComp, CarSegs.Num());
	return true;
}

bool AGeelWorld::NearestRoad(const FVector& At, FVector& OutPos, float& OutYaw) const
{
	const FVector2D Q(At.X / 100.0 + Origin.X, At.Y / 100.0 + Origin.Y);
	double Best = 1e18; bool Found = false;
	for (const FSeg& S : CarSegs)
	{
		const FVector2D D = S.B - S.A; const double L2 = D.SizeSquared(); if (L2 < 1e-6) continue;
		const double T = FMath::Clamp(FVector2D::DotProduct(Q - S.A, D) / L2, 0.0, 1.0);
		const FVector2D C = S.A + D * T; const double Dd = FVector2D::DistSquared(C, Q);
		if (Dd < Best) { Best = Dd; OutPos = P(C.X, C.Y); OutYaw = FMath::RadiansToDegrees(FMath::Atan2(D.Y, D.X)); Found = true; }
	}
	return Found;
}

TArray<FTransform> AGeelWorld::ParkingSpots(int32 Count, float MinR, float MaxR) const
{
	TArray<FTransform> Out; FRandomStream R(42);
	for (int32 Try = 0; Try < 4000 && Out.Num() < Count; Try++)
	{
		if (CarSegs.Num() == 0) break;
		const FSeg& S = CarSegs[R.RandRange(0, CarSegs.Num() - 1)];
		const FVector2D D = S.B - S.A; if (D.Size() < 12) continue;
		const FVector2D C = S.A + D * R.FRandRange(0.3, 0.7); const FVector2D Nn = FVector2D(-D.Y, D.X).GetSafeNormal();
		const FVector Pos = P(C.X + Nn.X * (S.W / 2 - 1.3), C.Y + Nn.Y * (S.W / 2 - 1.3), 0.0) + FVector(0, 0, 80);
		const float Dist = FVector2D(Pos.X, Pos.Y).Size();
		if (Dist < MinR || Dist > MaxR) continue;
		bool Close = false; for (auto& O : Out) if (FVector::Dist(O.GetLocation(), Pos) < 800) Close = true;
		if (Close) continue;
		Out.Add(FTransform(FRotator(0, FMath::RadiansToDegrees(FMath::Atan2(D.Y, D.X)), 0), Pos));
	}
	return Out;
}
