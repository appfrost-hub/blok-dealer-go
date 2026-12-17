#include "GeelCharacter.h"
#include "GeelCar.h"
#include "GeelWorld.h"
#include "GeelInput.h"
#include "EnhancedInputComponent.h"
#include "GameFramework/SpringArmComponent.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Camera/CameraComponent.h"
#include "Components/CapsuleComponent.h"
#include "Components/StaticMeshComponent.h"
#include "Components/SkeletalMeshComponent.h"
#include "Engine/StaticMesh.h"
#include "Engine/SkeletalMesh.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "EngineUtils.h"
#include "Animation/AnimInstance.h"

AGeelCharacter::AGeelCharacter()
{
	PrimaryActorTick.bCanEverTick = true;
	GetCapsuleComponent()->InitCapsuleSize(38.f, 92.f);
	bUseControllerRotationYaw = false;
	UCharacterMovementComponent* M = GetCharacterMovement();
	M->bOrientRotationToMovement = true; M->RotationRate = FRotator(0, 600, 0);
	M->MaxWalkSpeed = 450.f; M->JumpZVelocity = 620.f; M->AirControl = 0.4f;
	M->MaxStepHeight = 30.f;

	Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("Arm"));
	Arm->SetupAttachment(RootComponent); Arm->TargetArmLength = 420.f; Arm->bUsePawnControlRotation = true;
	Arm->SocketOffset = FVector(0, 40, 70); Arm->bEnableCameraLag = true; Arm->CameraLagSpeed = 12.f;
	Cam = CreateDefaultSubobject<UCameraComponent>(TEXT("Cam"));
	Cam->SetupAttachment(Arm);

}

void AGeelCharacter::BeginPlay()
{
	Super::BeginPlay();
	// Mannequin uit het Third Person-pakket als dat in het project zit, anders een eenvoudig figuurtje.
	USkeletalMesh* SK = LoadObject<USkeletalMesh>(nullptr, TEXT("/Game/Characters/Mannequins/Meshes/SKM_Manny_Simple.SKM_Manny_Simple"));
	if (SK)
	{
		GetMesh()->SetSkeletalMesh(SK);
		GetMesh()->SetRelativeLocationAndRotation(FVector(0, 0, -92), FRotator(0, -90, 0));
		if (UClass* Anim = LoadClass<UAnimInstance>(nullptr, TEXT("/Game/Characters/Mannequins/Anims/Unarmed/ABP_Unarmed.ABP_Unarmed_C"))) GetMesh()->SetAnimInstanceClass(Anim);
		return;
	}
	UStaticMesh* Cyl = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder.Cylinder"));
	UStaticMesh* Sph = LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere.Sphere"));
	auto Part = [&](UStaticMesh* M, FVector Loc, FVector Sc) {
		UStaticMeshComponent* C = NewObject<UStaticMeshComponent>(this);
		C->SetStaticMesh(M); C->SetupAttachment(RootComponent); C->SetRelativeLocation(Loc); C->SetRelativeScale3D(Sc);
		C->SetCollisionEnabled(ECollisionEnabled::NoCollision); C->RegisterComponent(); };
	Part(Cyl, FVector(0, 0, -15), FVector(0.6f, 0.45f, 1.4f));
	Part(Sph, FVector(0, 0, 75), FVector(0.38f));
}

void AGeelCharacter::MakeInput()
{
	if (Ctx) return;
	using namespace GeelInput;
	Ctx = NewObject<UInputMappingContext>(this);
	AMove = Act(this, EInputActionValueType::Axis2D); ALook = Act(this, EInputActionValueType::Axis2D);
	AJump = Act(this, EInputActionValueType::Boolean); ASprint = Act(this, EInputActionValueType::Boolean); AUse = Act(this, EInputActionValueType::Boolean);
	MapMove(Ctx, AMove); MapLook(Ctx, ALook);
	Map(Ctx, AJump, EKeys::SpaceBar); Map(Ctx, AJump, EKeys::Gamepad_FaceButton_Bottom);
	Map(Ctx, ASprint, EKeys::LeftShift); Map(Ctx, ASprint, EKeys::Gamepad_LeftThumbstick); Map(Ctx, ASprint, EKeys::Gamepad_FaceButton_Right);
	Map(Ctx, AUse, EKeys::E); Map(Ctx, AUse, EKeys::F); Map(Ctx, AUse, EKeys::Gamepad_FaceButton_Top);
}

void AGeelCharacter::PossessedBy(AController* C)
{
	Super::PossessedBy(C);
	MakeInput(); GeelInput::Use(this, Ctx);
}

void AGeelCharacter::SetupPlayerInputComponent(UInputComponent* IC)
{
	Super::SetupPlayerInputComponent(IC);
	MakeInput(); GeelInput::Use(this, Ctx);
	if (UEnhancedInputComponent* E = Cast<UEnhancedInputComponent>(IC))
	{
		E->BindAction(AMove, ETriggerEvent::Triggered, this, &AGeelCharacter::Move);
		E->BindAction(ALook, ETriggerEvent::Triggered, this, &AGeelCharacter::Look);
		E->BindAction(AJump, ETriggerEvent::Started, this, &ACharacter::Jump);
		E->BindAction(AJump, ETriggerEvent::Completed, this, &ACharacter::StopJumping);
		E->BindAction(ASprint, ETriggerEvent::Started, this, &AGeelCharacter::SprintOn);
		E->BindAction(ASprint, ETriggerEvent::Completed, this, &AGeelCharacter::SprintOff);
		E->BindAction(AUse, ETriggerEvent::Started, this, &AGeelCharacter::Use);
	}
}

void AGeelCharacter::Move(const FInputActionValue& V)
{
	const FVector2D In = V.Get<FVector2D>(); if (!Controller) return;
	const FRotator Yaw(0, Controller->GetControlRotation().Yaw, 0);
	AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::X), In.Y);
	AddMovementInput(FRotationMatrix(Yaw).GetUnitAxis(EAxis::Y), In.X);
}
void AGeelCharacter::Look(const FInputActionValue& V)
{
	const FVector2D In = V.Get<FVector2D>();
	AddControllerYawInput(In.X); AddControllerPitchInput(In.Y);
}
void AGeelCharacter::SprintOn() { GetCharacterMovement()->MaxWalkSpeed = 800.f; }
void AGeelCharacter::SprintOff() { GetCharacterMovement()->MaxWalkSpeed = 450.f; }

void AGeelCharacter::Use()
{
	// dichtste auto binnen 4 m: instappen
	AGeelCar* Best = nullptr; float Bd = 450.f;
	for (TActorIterator<AGeelCar> It(GetWorld()); It; ++It) { const float D = FVector::Dist2D(It->GetActorLocation(), GetActorLocation()); if (D < Bd) { Bd = D; Best = *It; } }
	if (!Best || !Controller) return;
	AController* C = Controller;
	Best->Driver = this;
	SetActorHiddenInGame(true); SetActorEnableCollision(false); GetCharacterMovement()->DisableMovement();
	C->Possess(Best);
}

void AGeelCharacter::LeaveCarAt(const FVector& Pos, float Yaw)
{
	SetActorLocationAndRotation(Pos, FRotator(0, Yaw, 0), false, nullptr, ETeleportType::TeleportPhysics);
	SetActorHiddenInGame(false); SetActorEnableCollision(true); GetCharacterMovement()->SetMovementMode(MOVE_Walking);
}

void AGeelCharacter::Tick(float Dt)
{
	Super::Tick(Dt);
	if (IsHidden()) return;
	// nooit vast: zit de capsule in iets of onder de grond, dan naar de dichtste weg
	FHitResult H;
	const bool Inside = GetWorld()->SweepSingleByChannel(H, GetActorLocation(), GetActorLocation() + FVector(0, 0, 1), FQuat::Identity, ECC_Pawn,
		FCollisionShape::MakeCapsule(30.f, 80.f), FCollisionQueryParams(NAME_None, false, this)) && H.bStartPenetrating;
	Stuck = (Inside || GetActorLocation().Z < -500.f) ? Stuck + Dt : 0.f;
	if (Stuck > 0.5f)
	{
		Stuck = 0.f; FVector P; float Y;
		if (AGeelWorld* W = AGeelWorld::Get(this)) if (W->NearestRoad(GetActorLocation(), P, Y)) SetActorLocation(P + FVector(0, 0, 120), false, nullptr, ETeleportType::TeleportPhysics);
	}
}
