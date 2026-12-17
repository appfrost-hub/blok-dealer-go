#pragma once
#include "CoreMinimal.h"
#include "InputAction.h"
#include "InputMappingContext.h"
#include "InputModifiers.h"
#include "EnhancedInputSubsystems.h"
#include "GameFramework/PlayerController.h"
#include "Engine/LocalPlayer.h"

// Invoer volledig in code gemaakt (geen assets nodig): toetsenbord + muis + PS/Xbox-controller.
namespace GeelInput
{
	inline UInputAction* Act(UObject* Outer, EInputActionValueType Type)
	{
		UInputAction* A = NewObject<UInputAction>(Outer);
		A->ValueType = Type;
		return A;
	}
	inline void Map(UInputMappingContext* Ctx, UInputAction* A, FKey Key, bool Negate = false, bool SwizzleYX = false, bool NegateY = false)
	{
		FEnhancedActionKeyMapping& M = Ctx->MapKey(A, Key);
		if (SwizzleYX) { UInputModifierSwizzleAxis* S = NewObject<UInputModifierSwizzleAxis>(Ctx); S->Order = EInputAxisSwizzle::YXZ; M.Modifiers.Add(S); }
		if (Negate) { UInputModifierNegate* N = NewObject<UInputModifierNegate>(Ctx); M.Modifiers.Add(N); }
		if (NegateY) { UInputModifierNegate* N = NewObject<UInputModifierNegate>(Ctx); N->bX = false; N->bZ = false; M.Modifiers.Add(N); }
	}
	// WASD + linker stick als 2D-beweging
	inline void MapMove(UInputMappingContext* Ctx, UInputAction* A)
	{
		Map(Ctx, A, EKeys::W, false, true); Map(Ctx, A, EKeys::S, true, true);
		Map(Ctx, A, EKeys::D); Map(Ctx, A, EKeys::A, true);
		Map(Ctx, A, EKeys::Gamepad_Left2D);
	}
	inline void MapLook(UInputMappingContext* Ctx, UInputAction* A)
	{
		Map(Ctx, A, EKeys::Mouse2D, false, false, true);
		Map(Ctx, A, EKeys::Gamepad_Right2D, false, false, true);
	}
	inline void Use(APawn* Pawn, UInputMappingContext* Ctx)
	{
		APlayerController* PC = Pawn ? Cast<APlayerController>(Pawn->GetController()) : nullptr;
		if (!PC || !PC->GetLocalPlayer()) return;
		if (UEnhancedInputLocalPlayerSubsystem* Sub = ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(PC->GetLocalPlayer()))
		{
			Sub->ClearAllMappings();
			Sub->AddMappingContext(Ctx, 0);
		}
	}
}
