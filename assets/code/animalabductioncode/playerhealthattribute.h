#pragma once

#include "CoreMinimal.h"
#include "Character/PlayerAttributeSet.h"
#include "AbilitySystemComponent.h"
#include "PlayerHealthAttributeSet.generated.h"

UCLASS()
class ANIMAL_GAME_API UPlayerHealthAttributeSet : public UPlayerAttributeSet
{
    GENERATED_BODY()

public:

    //Savannah:
    //Override the PostGameplayEffectExecute, declare what happens when health changes, and declare the health gameplay attribute data
    void PostGameplayEffectExecute(const struct FGameplayEffectModCallbackData& Data) override;

    UPROPERTY()
    FPlayAttributeEvent OnHealthChanged;

    UPROPERTY()
    FGameplayAttributeData Health;
    PLAY_ATTRIBUTE_ACCESSORS(UPlayerHealthAttributeSet, Health);
};