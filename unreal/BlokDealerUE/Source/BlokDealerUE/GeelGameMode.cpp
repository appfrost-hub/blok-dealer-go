#include "GeelGameMode.h"
#include "GeelWorld.h"
#include "GeelCharacter.h"
#include "GeelCar.h"
#include "GameFramework/PlayerStart.h"
#include "Engine/DirectionalLight.h"
#include "Engine/SkyLight.h"
#include "Engine/ExponentialHeightFog.h"
#include "Components/DirectionalLightComponent.h"
#include "Components/SkyLightComponent.h"
#include "Components/SkyAtmosphereComponent.h"
#include "Components/ExponentialHeightFogComponent.h"
#include "Engine/Canvas.h"
#include "Engine/Font.h"
#include "EngineUtils.h"
#include "Engine/Engine.h"

AGeelGameMode::AGeelGameMode()
{
	DefaultPawnClass = AGeelCharacter::StaticClass();
	HUDClass = AGeelHUD::StaticClass();
}

void AGeelGameMode::InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage)
{
	Super::InitGame(MapName, Options, ErrorMessage);
	UWorld* W = GetWorld();
	FActorSpawnParameters SP; SP.SpawnCollisionHandlingOverride = ESpawnActorCollisionHandlingMethod::AlwaysSpawn;
	AGeelWorld* G = W->SpawnActor<AGeelWorld>(FVector::ZeroVector, FRotator::ZeroRotator, SP);
	if (!G || !G->Build()) return;

	// licht en lucht, alleen als het level er zelf geen heeft
	if (!TActorIterator<ADirectionalLight>(W))
	{
		ADirectionalLight* Sun = W->SpawnActor<ADirectionalLight>(FVector(0, 0, 5000), FRotator(-38, 35, 0), SP);
		UDirectionalLightComponent* L = Cast<UDirectionalLightComponent>(Sun->GetLightComponent());
		L->SetMobility(EComponentMobility::Movable); L->SetIntensity(7.f); L->SetAtmosphereSunLight(true);
		L->SetLightColor(FLinearColor(1.f, 0.9f, 0.78f));
		AActor* Sky = W->SpawnActor<AActor>(AActor::StaticClass(), FTransform::Identity, SP);
		USkyAtmosphereComponent* Atm = NewObject<USkyAtmosphereComponent>(Sky); Sky->SetRootComponent(Atm); Atm->RegisterComponent();
		ASkyLight* SL = W->SpawnActor<ASkyLight>(FVector(0, 0, 1000), FRotator::ZeroRotator, SP);
		USkyLightComponent* SC = SL->GetLightComponent(); SC->SetMobility(EComponentMobility::Movable);
		SC->bRealTimeCapture = true; SC->SetIntensity(1.2f); SC->RecaptureSky();
		AExponentialHeightFog* F = W->SpawnActor<AExponentialHeightFog>(FVector::ZeroVector, FRotator::ZeroRotator, SP);
		F->GetComponent()->SetFogDensity(0.012f); F->GetComponent()->SetFogHeightFalloff(0.25f);
	}
	// startpunt op de Markt en een paar auto's in de buurt
	W->SpawnActor<APlayerStart>(FVector(0, 0, 200), FRotator::ZeroRotator, SP);
	const FLinearColor Cols[6] = { FLinearColor(0.5f, 0.02f, 0.02f), FLinearColor(0.02f, 0.1f, 0.4f), FLinearColor(0.8f, 0.8f, 0.8f), FLinearColor(0.03f, 0.03f, 0.03f), FLinearColor(0.6f, 0.35f, 0.02f), FLinearColor(0.1f, 0.3f, 0.1f) };
	int i = 0;
	for (const FTransform& T : G->ParkingSpots(10, 1500.f, 9000.f))
		if (AGeelCar* C = W->SpawnActor<AGeelCar>(T.GetLocation(), T.Rotator(), SP)) C->SetColor(Cols[i++ % 6]);
}

void AGeelHUD::DrawHUD()
{
	Super::DrawHUD();
	if (!Canvas) return;
	UFont* F = GEngine->GetLargeFont();
	APawn* P = GetOwningPawn();
	const float X = 30, Y = Canvas->ClipY - 140;
	if (AGeelCar* C = Cast<AGeelCar>(P))
	{
		DrawText(FString::Printf(TEXT("%d km/u"), FMath::RoundToInt(FMath::Abs(C->Speed) * 0.036f)), FLinearColor::White, Canvas->ClipX - 200, Canvas->ClipY - 90, F, 2.f);
		if (C->DriftShow > 0) DrawText(FString::Printf(TEXT("DRIFT %d  x%d"), FMath::RoundToInt(C->DriftPts), FMath::RoundToInt(C->ComboMul)), FLinearColor(0.78f, 1.f, 0.24f), Canvas->ClipX / 2 - 120, 120, F, 2.f);
		if (C->TitleT > 0) DrawText(C->Title, FLinearColor(1.f, 0.85f, 0.2f), Canvas->ClipX / 2 - 140, 170, F, 2.2f);
		DrawText(FString::Printf(TEXT("Beste drift: %d   Respect: +%d"), FMath::RoundToInt(C->Best), C->Respect), FLinearColor::White, X, 30, F, 1.2f);
		DrawText(TEXT("W/RT gas   S/LT rem   A-D/stick sturen   SPATIE/A/R1 drift   E/Y uitstappen"), FLinearColor(1, 1, 1, 0.7f), X, Y + 100, F, 1.f);
	}
	else
	{
		DrawText(TEXT("WASD/stick lopen   SHIFT/L3 sprinten   SPATIE/A springen   E/Y instappen bij een auto"), FLinearColor(1, 1, 1, 0.7f), X, Y + 100, F, 1.f);
	}
}
