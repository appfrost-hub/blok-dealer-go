#pragma once
#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/HUD.h"
#include "GeelGameMode.generated.h"

UCLASS()
class AGeelGameMode : public AGameModeBase
{
	GENERATED_BODY()
public:
	AGeelGameMode();
	virtual void InitGame(const FString& MapName, const FString& Options, FString& ErrorMessage) override;
};

UCLASS()
class AGeelHUD : public AHUD
{
	GENERATED_BODY()
public:
	virtual void DrawHUD() override;
};
