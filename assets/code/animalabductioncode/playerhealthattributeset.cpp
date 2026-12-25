#include "Character/PlayerHealthAttributeSet.h"
#include "GameplayEffectExtension.h"


//Savannah: 
// Broadcast the updated health for easy access
void UPlayerHealthAttributeSet::PostGameplayEffectExecute(const struct FGameplayEffectModCallbackData& Data)
{
    if (Data.EvaluatedData.Attribute == GetHealthAttribute())
    {
        OnHealthChanged.Broadcast(Data.EvaluatedData.Magnitude, GetHealth());
    }
}