#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Pawn.h"
#include "InputActionValue.h"
#include "GeelCar.generated.h"

class UBoxComponent; class USpringArmComponent; class UCameraComponent; class UStaticMeshComponent;
class UInputAction; class UInputMappingContext; class AGeelCharacter;

// Arcade-auto zoals in de webgame: neus (Yaw) en rijrichting (VelYaw) los van elkaar = driften.
// Botst met muren via een sweep en glijdt erlangs; raakt hij toch vast, dan draait hij vrij of gaat hij terug op de weg.
UCLASS()
class AGeelCar : public APawn
{
	GENERATED_BODY()
public:
	AGeelCar();
	virtual void Tick(float Dt) override;
	virtual void SetupPlayerInputComponent(UInputComponent* IC) override;
	virtual void PossessedBy(AController* C) override;
	void SetColor(const FLinearColor& C);

	UPROPERTY() AGeelCharacter* Driver = nullptr;
	// voor het scherm
	float Speed = 0.f;          // cm/s langs de rijrichting
	float DriftPts = 0.f, DriftShow = 0.f, ComboMul = 1.f, Best = 0.f; int32 Respect = 0;
	FString Title; float TitleT = 0.f;
private:
	UPROPERTY() UBoxComponent* Box;
	UPROPERTY() USpringArmComponent* Arm;
	UPROPERTY() UCameraComponent* Cam;
	UPROPERTY() TArray<UStaticMeshComponent*> Wheels;
	UPROPERTY() TArray<UStaticMeshComponent*> Paint;
	UPROPERTY() UInputMappingContext* Ctx;
	UPROPERTY() UInputAction* AThr; UPROPERTY() UInputAction* ABrk; UPROPERTY() UInputAction* ASteer;
	UPROPERTY() UInputAction* ADrift; UPROPERTY() UInputAction* AExit; UPROPERTY() UInputAction* ALook;
	float Thr = 0, Brk = 0, Steer = 0; bool bDrift = false;
	float Yaw = 0, VelYaw = 0, Boost = 0, DriftT = 0, ChainT = 0;
	bool bDrifting = false, bInit = false;
	FVector CheckPos; float CheckT = 0; int32 StuckN = 0;
	void MakeInput();
	void OnThr(const FInputActionValue& V) { Thr = V.Get<float>(); }
	void OnBrk(const FInputActionValue& V) { Brk = V.Get<float>(); }
	void OnSteer(const FInputActionValue& V) { Steer = V.Get<float>(); }
	void OnThr0(const FInputActionValue& V) { Thr = 0; }
	void OnBrk0(const FInputActionValue& V) { Brk = 0; }
	void OnSteer0(const FInputActionValue& V) { Steer = 0; }
	void OnDrift() { bDrift = true; } void OnDrift0() { bDrift = false; }
	void OnLook(const FInputActionValue& V);
	void Exit();
	void MoveWithSlide(const FVector& Delta);
	void Unstick(float Dt);
	void EndDrift();
};
