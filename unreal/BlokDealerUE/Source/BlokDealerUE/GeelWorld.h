#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "GeelWorld.generated.h"

class UProceduralMeshComponent;
class UMaterialInterface;

// Bouwt Geel op uit Content/Data/geel_ue.json (kaart uit OpenStreetMap, zelfde als de webgame).
// Gebouwen zijn gesloten blokken; spleten tussen gebouwen zijn opgevuld (gaps) zodat je nergens tussen raakt.
UCLASS()
class AGeelWorld : public AActor
{
	GENERATED_BODY()
public:
	AGeelWorld();
	bool Build();
	// dichtste punt op een autoweg (UE-coordinaten, cm) en de richting van die weg
	bool NearestRoad(const FVector& At, FVector& OutPos, float& OutYaw) const;
	// willekeurige plekken langs autowegen tussen MinR en MaxR (cm) van het midden
	TArray<FTransform> ParkingSpots(int32 Count, float MinR, float MaxR) const;
	static AGeelWorld* Get(const UObject* Ctx);

	FVector2D Origin; // markt in meters (wordt 0,0 in UE)
private:
	struct FSeg { FVector2D A, B; float W; };
	TArray<FSeg> CarSegs;
	UPROPERTY() TArray<UMaterialInterface*> Mats;
	UMaterialInterface* Mat(const FLinearColor& C);
	FVector P(double X, double Z, double Y = 0) const { return FVector((X - Origin.X) * 100.0, (Z - Origin.Y) * 100.0, Y * 100.0); }
};
