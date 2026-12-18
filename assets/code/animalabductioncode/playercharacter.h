#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "AbilitySystemInterface.h"
#include "Character/PlayerHealthAttributeSet.h"
#include "PlayerCharacter.generated.h"


//Savannah:
//Give us access to these components
class UAbilitySystemComponent;
class UPlayHealthAttributeSet;

UCLASS()
class ANIMAL_GAME_API APlayerCharacter : public ACharacter, public IAbilitySystemInterface
{
    GENERATED_BODY()

public:

    //Savannah:
    //Constructor! :)
    APlayerCharacter();


    //Savannah:
    //Give us the ability system compnenet and a health initialized at 100
    UPROPERTY(VisibleAnywhere, BlueprintReadOnly)
    TObjectPtr<UAbilitySystemComponent> AbilitySystemComponent;

    UPROPERTY(VisibleAnywhere)
    TObjectPtr<UPlayerHealthAttributeSet> HealthAttributeSet;

    UPROPERTY(EditAnywhere)
    float InitialHealth = 3.0f;

    //Savannah:
    //What to do when a character's health is altered
    UFUNCTION(BlueprintNativeEvent, BlueprintCallable, Category = "Health")
    void HandleHealthChanged(float Magnitude, float NewHealth);

    //Savannah: Override both the GetAbilitySystemComponent and the BeginPlay nodes
    virtual class UAbilitySystemComponent* GetAbilitySystemComponent() const override;

protected:
    virtual void BeginPlay() override;
};