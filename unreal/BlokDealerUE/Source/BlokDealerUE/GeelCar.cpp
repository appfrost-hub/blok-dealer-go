#include "GeelCar.h"
#include "GeelCharacter.h"
#include "GeelWorld.h"
#include "GeelInput.h"
#include "EnhancedInputComponent.h"
#include "Components/BoxComponent.h"
#include "Components/StaticMeshComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "Camera/CameraComponent.h"
#include "Engine/StaticMesh.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "UObject/ConstructorHelpers.h"

static const float TOP = 3200.f, ACC = 1300.f, BRAKE = 2600.f, REV = 900.f;

AGeelCar::AGeelCar()
{
	PrimaryActorTick.bCanEverTick = true;
	Box = CreateDefaultSubobject<UBoxComponent>(TEXT("Box"));
	Box->SetBoxExtent(FVector(210, 90, 60)); Box->SetCollisionProfileName(TEXT("Pawn"));
	RootComponent = Box;
	static ConstructorHelpers::FObjectFinder<UStaticMesh> CubeF(TEXT("/Engine/BasicShapes/Cube.Cube"));
	static ConstructorHelpers::FObjectFinder<UStaticMesh> CylF(TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
	UStaticMesh* Cube = CubeF.Object; UStaticMesh* Cyl = CylF.Object;
	auto Part = [&](const TCHAR* N, UStaticMesh* M, FVector Loc, FVector Scale, FRotator R = FRotator::ZeroRotator) {
		UStaticMeshComponent* C = CreateDefaultSubobject<UStaticMeshComponent>(N);
		C->SetupAttachment(Box); C->SetStaticMesh(M); C->SetRelativeLocationAndRotation(Loc, R); C->SetRelativeScale3D(Scale);
		C->SetCollisionEnabled(ECollisionEnabled::NoCollision); return C; };
	Paint.Add(Part(TEXT("Body"), Cube, FVector(0, 0, -5), FVector(4.3f, 1.8f, 0.6f)));
	Paint.Add(Part(TEXT("Cabin"), Cube, FVector(-30, 0, 45), FVector(2.3f, 1.6f, 0.55f)));
	Part(TEXT("Glass"), Cube, FVector(-30, 0, 46), FVector(2.2f, 1.65f, 0.42f));
	const FVector WP[4] = { FVector(135, 85, -28), FVector(135, -85, -28), FVector(-135, 85, -28), FVector(-135, -85, -28) };
	for (int i = 0; i < 4; i++) Wheels.Add(Part(*FString::Printf(TEXT("Wheel%d"), i), Cyl, WP[i], FVector(0.68f, 0.68f, 0.3f), FRotator(0, 0, 90)));
	Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("Arm"));
	Arm->SetupAttachment(Box); Arm->TargetArmLength = 720.f; Arm->SetRelativeRotation(FRotator(-14, 0, 0));
	Arm->SocketOffset = FVector(0, 0, 160); Arm->bEnableCameraLag = true; Arm->CameraLagSpeed = 7.f;
	Arm->bEnableCameraRotationLag = true; Arm->CameraRotationLagSpeed = 5.f; Arm->bDoCollisionTest = true;
	Cam = CreateDefaultSubobject<UCameraComponent>(TEXT("Cam")); Cam->SetupAttachment(Arm); Cam->SetFieldOfView(80.f);
	AutoPossessAI = EAutoPossessAI::Disabled;
}

void AGeelCar::SetColor(const FLinearColor& C)
{
	UMaterialInterface* Base = LoadObject<UMaterialInterface>(nullptr, TEXT("/Engine/BasicShapes/BasicShapeMaterial.BasicShapeMaterial"));
	UMaterialInstanceDynamic* M = UMaterialInstanceDynamic::Create(Base, this); M->SetVectorParameterValue(TEXT("Color"), C);
	for (UStaticMeshComponent* P : Paint) P->SetMaterial(0, M);
	UMaterialInstanceDynamic* Bl = UMaterialInstanceDynamic::Create(Base, this); Bl->SetVectorParameterValue(TEXT("Color"), FLinearColor(0.02f, 0.02f, 0.02f));
	for (UStaticMeshComponent* W : Wheels) W->SetMaterial(0, Bl);
	TArray<UStaticMeshComponent*> All; GetComponents(All);
	UMaterialInstanceDynamic* Gl = UMaterialInstanceDynamic::Create(Base, this); Gl->SetVectorParameterValue(TEXT("Color"), FLinearColor(0.05f, 0.08f, 0.1f));
	for (UStaticMeshComponent* S : All) if (S->GetName().Contains(TEXT("Glass"))) S->SetMaterial(0, Gl);
	Yaw = VelYaw = FMath::DegreesToRadians(GetActorRotation().Yaw);
}

void AGeelCar::MakeInput()
{
	if (Ctx) return;
	using namespace GeelInput;
	Ctx = NewObject<UInputMappingContext>(this);
	AThr = Act(this, EInputActionValueType::Axis1D); ABrk = Act(this, EInputActionValueType::Axis1D); ASteer = Act(this, EInputActionValueType::Axis1D);
	ADrift = Act(this, EInputActionValueType::Boolean); AExit = Act(this, EInputActionValueType::Boolean); ALook = Act(this, EInputActionValueType::Axis2D);
	Map(Ctx, AThr, EKeys::W); Map(Ctx, AThr, EKeys::Up); Map(Ctx, AThr, EKeys::Gamepad_RightTriggerAxis);
	Map(Ctx, ABrk, EKeys::S); Map(Ctx, ABrk, EKeys::Down); Map(Ctx, ABrk, EKeys::Gamepad_LeftTriggerAxis);
	Map(Ctx, ASteer, EKeys::D); Map(Ctx, ASteer, EKeys::Right); Map(Ctx, ASteer, EKeys::A, true); Map(Ctx, ASteer, EKeys::Left, true);
	Map(Ctx, ASteer, EKeys::Gamepad_LeftX);
	Map(Ctx, ADrift, EKeys::SpaceBar); Map(Ctx, ADrift, EKeys::Gamepad_FaceButton_Bottom); Map(Ctx, ADrift, EKeys::Gamepad_RightShoulder);
	Map(Ctx, AExit, EKeys::E); Map(Ctx, AExit, EKeys::F); Map(Ctx, AExit, EKeys::Gamepad_FaceButton_Top);
	MapLook(Ctx, ALook);
}

void AGeelCar::PossessedBy(AController* C) { Super::PossessedBy(C); MakeInput(); GeelInput::Use(this, Ctx); Yaw = VelYaw = FMath::DegreesToRadians(GetActorRotation().Yaw); }

void AGeelCar::SetupPlayerInputComponent(UInputComponent* IC)
{
	Super::SetupPlayerInputComponent(IC);
	MakeInput(); GeelInput::Use(this, Ctx);
	if (UEnhancedInputComponent* E = Cast<UEnhancedInputComponent>(IC))
	{
		E->BindAction(AThr, ETriggerEvent::Triggered, this, &AGeelCar::OnThr); E->BindAction(AThr, ETriggerEvent::Completed, this, &AGeelCar::OnThr0);
		E->BindAction(ABrk, ETriggerEvent::Triggered, this, &AGeelCar::OnBrk); E->BindAction(ABrk, ETriggerEvent::Completed, this, &AGeelCar::OnBrk0);
		E->BindAction(ASteer, ETriggerEvent::Triggered, this, &AGeelCar::OnSteer); E->BindAction(ASteer, ETriggerEvent::Completed, this, &AGeelCar::OnSteer0);
		E->BindAction(ADrift, ETriggerEvent::Started, this, &AGeelCar::OnDrift); E->BindAction(ADrift, ETriggerEvent::Completed, this, &AGeelCar::OnDrift0);
		E->BindAction(AExit, ETriggerEvent::Started, this, &AGeelCar::Exit);
		E->BindAction(ALook, ETriggerEvent::Triggered, this, &AGeelCar::OnLook);
	}
}

void AGeelCar::OnLook(const FInputActionValue& V)
{
	// even rondkijken; de camera draait vanzelf terug
	const FVector2D In = V.Get<FVector2D>();
	FRotator R = Arm->GetRelativeRotation(); R.Yaw = FMath::Clamp(R.Yaw + In.X * 2.f, -150.f, 150.f); R.Pitch = FMath::Clamp(R.Pitch + In.Y * 1.5f, -45.f, 5.f);
	Arm->SetRelativeRotation(R);
}

void AGeelCar::Exit()
{
	if (!Driver || !Controller) return;
	EndDrift();
	// uitstappen links, anders rechts, anders achter; nooit in een muur
	const FVector Fw = GetActorForwardVector(), Rt = GetActorRightVector();
	const FVector Tries[4] = { -Rt * 220, Rt * 220, -Fw * 330, Fw * 330 };
	FVector Out = GetActorLocation() + FVector(0, 0, 400);
	for (const FVector& T : Tries)
	{
		const FVector P = GetActorLocation() + T + FVector(0, 0, 40);
		if (!GetWorld()->OverlapAnyTestByChannel(P, FQuat::Identity, ECC_Pawn, FCollisionShape::MakeCapsule(40, 92), FCollisionQueryParams(NAME_None, false, this))) { Out = P; break; }
	}
	AController* C = Controller; AGeelCharacter* D = Driver; Driver = nullptr;
	Thr = Brk = Steer = 0; bDrift = false;
	D->LeaveCarAt(Out, GetActorRotation().Yaw);
	C->Possess(D);
}

void AGeelCar::MoveWithSlide(const FVector& Delta)
{
	FHitResult Hit;
	AddActorWorldOffset(Delta, true, &Hit);
	if (!Hit.bBlockingHit) return;
	if (Hit.bStartPenetrating)
	{
		// al in een muur: eruit duwen
		AddActorWorldOffset(FVector(Hit.Normal.X, Hit.Normal.Y, 0).GetSafeNormal() * (Hit.PenetrationDepth + 2.f), false);
		return;
	}
	FVector N = Hit.ImpactNormal; N.Z = 0; N.Normalize();
	const FVector Dir = Delta.GetSafeNormal2D();
	const float Into = -FVector::DotProduct(Dir, N); // 1 = recht erop
	// botsing: snelheid verliezen naargelang de hoek
	Speed *= FMath::Clamp(1.f - Into * 0.85f, 0.1f, 1.f);
	if (Into > 0.8f) { Speed = -Speed * 0.25f; return; }
	// rest van de beweging langs de muur
	const FVector Rem = FVector::VectorPlaneProject(Delta * (1.f - Hit.Time), N);
	AddActorWorldOffset(Rem, true);
	// rijrichting en neus draaien mee met de muur
	const FVector Slide = FVector::VectorPlaneProject(Dir, N).GetSafeNormal();
	if (!Slide.IsNearlyZero())
	{
		const float SY = FMath::Atan2(Slide.Y, Slide.X);
		VelYaw = SY;
		Yaw += FMath::FindDeltaAngleRadians(Yaw, SY) * 0.35f;
	}
}

void AGeelCar::Unstick(float Dt)
{
	const float In = FMath::Max(Thr, Brk);
	if (In < 0.3f) { CheckT = 0; StuckN = 0; CheckPos = GetActorLocation(); return; }
	CheckT += Dt;
	if (CheckT < 1.f) return;
	const bool Stuck = FVector::Dist2D(GetActorLocation(), CheckPos) < 120.f;
	CheckT = 0; CheckPos = GetActorLocation(); StuckN = Stuck ? StuckN + 1 : 0;
	if (!Stuck) return;
	// draai de neus naar de meest open richting
	const float Sg = Thr >= Brk ? 1.f : -1.f; float BestA = Yaw, BestD = -1;
	for (int k = -9; k <= 9; k++)
	{
		const float A = Yaw + k * 0.2f; FHitResult H;
		const FVector S = GetActorLocation() + FVector(0, 0, 100), E = S + FVector(FMath::Cos(A), FMath::Sin(A), 0) * 1500.f * Sg;
		const float D = GetWorld()->SweepSingleByChannel(H, S, E, FQuat::Identity, ECC_WorldStatic, FCollisionShape::MakeSphere(80), FCollisionQueryParams(NAME_None, false, this)) ? H.Distance : 1500.f;
		if (D > BestD + 30.f) { BestD = D; BestA = A; }
	}
	Yaw = VelYaw = BestA; Speed = 0;
	if (StuckN >= 3)
	{
		StuckN = 0; FVector P; float Y;
		if (AGeelWorld* W = AGeelWorld::Get(this)) if (W->NearestRoad(GetActorLocation(), P, Y))
		{
			SetActorLocation(P + FVector(0, 0, 80), false, nullptr, ETeleportType::TeleportPhysics);
			Yaw = VelYaw = FMath::DegreesToRadians(Y); Title = TEXT("Terug op de weg"); TitleT = 2.f;
		}
	}
}

void AGeelCar::EndDrift()
{
	if (!bDrifting) return;
	bDrifting = false;
	ChainT = 1.6f;
	if (DriftT > 0.6f) Boost = FMath::Min(1.2f, DriftT * 0.4f); // mini-turbo na een drift
	if (DriftT >= 3.f && DriftPts > 1500.f) { Respect++; Title = TEXT("LANGE DRIFT! +1 respect"); TitleT = 2.5f; }
	DriftT = 0;
}

void AGeelCar::Tick(float Dt)
{
	Super::Tick(Dt);
	Dt = FMath::Min(Dt, 0.05f);
	if (!bInit) { bInit = true; Yaw = VelYaw = FMath::DegreesToRadians(GetActorRotation().Yaw); }
	const bool Driven = Driver != nullptr;
	const float T = Driven ? Thr : 0, B = Driven ? Brk : 0, St = Driven ? Steer : 0;
	const float Abs = FMath::Abs(Speed);
	// gas, rem, achteruit
	if (T > 0.05f) Speed += (Speed < 0 ? BRAKE : ACC * (1.f - FMath::Max(0.f, Speed) / (TOP * (1.f + Boost * 0.3f)))) * T * Dt;
	if (B > 0.05f) Speed -= (Speed > 0 ? BRAKE : ACC * 0.6f * (1.f + Speed / REV)) * B * Dt;
	if (T <= 0.05f && B <= 0.05f) Speed = FMath::FInterpTo(Speed, 0.f, Dt, 0.6f);
	Boost = FMath::Max(0.f, Boost - Dt);
	if (Boost > 0) Speed = FMath::Min(Speed + 900.f * Dt, TOP * 1.25f);

	// sturen: gevoelig bij lage snelheid, rustiger bij hoge
	const bool WantDrift = Driven && bDrift && Speed > 900.f;
	const float SteerRate = (WantDrift ? 2.9f : 2.1f) * FMath::Clamp(Abs / 500.f, 0.f, 1.f) * FMath::Lerp(1.f, 0.6f, FMath::Clamp(Abs / TOP, 0.f, 1.f));
	Yaw += St * SteerRate * Dt * (Speed < 0 ? -1.f : 1.f);
	// grip: rijrichting volgt de neus; tijdens een drift heel traag (glijden)
	const float Slip = FMath::FindDeltaAngleRadians(VelYaw, Yaw);
	const float Grip = WantDrift ? 1.3f : (FMath::Abs(Slip) > 0.35f ? 4.f : 9.f);
	VelYaw += Slip * FMath::Min(1.f, Grip * Dt);
	if (WantDrift) Speed *= FMath::Pow(T > 0.3f ? 0.97f : 0.85f, Dt); // gas houdt de drift in leven

	// punten
	const float Ang = FMath::Abs(FMath::FindDeltaAngleRadians(VelYaw, Yaw));
	if (Ang > 0.25f && Speed > 900.f)
	{
		if (!bDrifting) { bDrifting = true; if (ChainT <= 0) { DriftPts = 0; ComboMul = 1; } else ComboMul = FMath::Min(8.f, ComboMul + 1); }
		DriftT += Dt; DriftPts += Ang * Speed * 0.01f * ComboMul * Dt * 10.f; DriftShow = 2.f;
		Best = FMath::Max(Best, DriftPts);
		static const TCHAR* Titles[4] = { TEXT("NETJES!"), TEXT("ZALIG!"), TEXT("BEEST!"), TEXT("LEGENDE VAN GEEL!") };
		static const float Lim[4] = { 500, 1500, 3000, 6000 };
		for (int i = 3; i >= 0; i--) if (DriftPts > Lim[i]) { if (Title != Titles[i]) { Title = Titles[i]; TitleT = 1.5f; } break; }
	}
	else if (bDrifting) EndDrift();
	ChainT -= Dt; TitleT -= Dt; DriftShow -= Dt;

	MoveWithSlide(FVector(FMath::Cos(VelYaw), FMath::Sin(VelYaw), 0) * Speed * Dt);
	if (Driven) Unstick(Dt);
	// op de grond houden
	FVector L = GetActorLocation(); L.Z = 66.f; SetActorLocation(L);
	SetActorRotation(FRotator(0, FMath::RadiansToDegrees(Yaw), 0));
	// wielen en camera
	for (int i = 0; i < 2; i++) Wheels[i]->SetRelativeRotation(FRotator(0, St * 25.f, 90));
	FRotator R = Arm->GetRelativeRotation();
	const float LookYaw = FMath::RadiansToDegrees(FMath::FindDeltaAngleRadians(Yaw, VelYaw)) * 0.5f; // camera toont de drifthoek
	R.Yaw = FMath::FInterpTo(R.Yaw, Speed > 300 ? LookYaw : R.Yaw, Dt, 2.f); R.Pitch = FMath::FInterpTo(R.Pitch, -14.f, Dt, 1.f);
	Arm->SetRelativeRotation(R);
	Cam->SetFieldOfView(80.f + FMath::Clamp(Abs / TOP, 0.f, 1.2f) * 14.f + Boost * 6.f);
}
