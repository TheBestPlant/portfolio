#include "Character/PlayerCharacter.h"
#include "AbilitySystemComponent.h"
#include "Character/PlayerHealthAttributeSet.h"
#include "Character/PlayerAttributeSet.h"


//Savannah: 
// Return the ability system component when you need it from a character
UAbilitySystemComponent* APlayerCharacter::GetAbilitySystemComponent() const
{
    return AbilitySystemComponent;
}

//Savannah:
// Constructor: add the ability system component and the health attribute
APlayerCharacter::APlayerCharacter()
{
    PrimaryActorTick.bCanEverTick = true;

    AbilitySystemComponent = CreateDefaultSubobject<UAbilitySystemComponent>(TEXT("AbilitySystemComponent"));

	HealthAttributeSet = CreateDefaultSubobject<UPlayerHealthAttributeSet>(TEXT("HealthAttributeSet"));
}
 
//Savannah:
// Overwrite BeginPlay() to give the character a health attribute set to the right value
void APlayerCharacter::BeginPlay()
{
	Super::BeginPlay();
 
	if (HealthAttributeSet)
	{
		HealthAttributeSet->OnHealthChanged.AddDynamic(this, &APlayerCharacter::HandleHealthChanged);
	}
	if (AbilitySystemComponent)
	{
		AbilitySystemComponent->InitAbilityActorInfo(this, this);
		AbilitySystemComponent->SetNumericAttributeBase(UPlayerHealthAttributeSet::GetHealthAttribute(), InitialHealth);
	}
}
 
//Savannah:
//If health is below 0, kill this thang
void APlayerCharacter::HandleHealthChanged_Implementation(float Magnitude, float NewHealth)
{
	if (NewHealth <= 0)
	{
		//Destroy();
		//Removed for logic to be hosted in blueprints
	}
}
