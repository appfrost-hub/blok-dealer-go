#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "InputActionValue.h"
#include "GeelCharacter.generated.h"

class UInputAction; class UInputMappingContext; class USpringArmComponent; class UCameraComponent;

UCLASS()
class AGeelCharacter : public ACharacter
{
	GENERATED_BODY()
public:
	AGeelCharacter();
	virtual void SetupPlayerInputComponent(UInputComponent* IC) override;
	virtual void PossessedBy(AController* C) override;
	virtual void Tick(float Dt) override;
	virtual void BeginPlay() override;
	void LeaveCarAt(const FVector& Pos, float Yaw);
private:
	UPROPERTY() USpringArmComponent* Arm;
	UPROPERTY() UCameraComponent* Cam;
	UPROPERTY() UInputMappingContext* Ctx;
	UPROPERTY() UInputAction* AMove; UPROPERTY() UInputAction* ALook; UPROPERTY() UInputAction* AJump;
	UPROPERTY() UInputAction* ASprint; UPROPERTY() UInputAction* AUse;
	void Move(const FInputActionValue& V); void Look(const FInputActionValue& V);
	void SprintOn() ; void SprintOff(); void Use();
	void MakeInput();
	float Stuck = 0.f;
};
