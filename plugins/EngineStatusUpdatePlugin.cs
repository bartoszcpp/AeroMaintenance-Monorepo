using System;
using Microsoft.Xrm.Sdk;

namespace AeroMaintenance.Plugins
{
    public class EngineStatusUpdatePlugin : IPlugin
    {
        public void Execute(IServiceProvider serviceProvider)
        {
            // 1. Pobranie narzędzi i kontekstu z serwera Dataverse
            IPluginExecutionContext context = (IPluginExecutionContext)serviceProvider.GetService(typeof(IPluginExecutionContext));
            IOrganizationServiceFactory serviceFactory = (IOrganizationServiceFactory)serviceProvider.GetService(typeof(IOrganizationServiceFactory));
            IOrganizationService service = serviceFactory.CreateOrganizationService(context.UserId);
            ITracingService tracingService = (ITracingService)serviceProvider.GetService(typeof(ITracingService));

            try
            {
                // 2. Weryfikacja: Uruchamiamy tylko dla tabeli "Przegląd"
                if (!context.InputParameters.Contains("Target") || !(context.InputParameters["Target"] is Entity))
                    return;

                Entity reviewEntity = (Entity)context.InputParameters["Target"];

                // Zmień "crXXX_przeglad" na systemową nazwę Twojej tabeli z przedrostkiem
                if (reviewEntity.LogicalName != "crXXX_przeglad") 
                    return;

                // 3. Sprawdzenie, czy formularz przesłał "Stopień uszkodzenia"
                // Zmień "crXXX_stopienuszkodzenia" na nazwę systemową Twojej kolumny
                if (reviewEntity.Contains("crXXX_stopienuszkodzenia"))
                {
                    int damageValue = reviewEntity.GetAttributeValue<int>("crXXX_stopienuszkodzenia");
                    tracingService.Trace($"Odczytano uszkodzenie z suwaka: {damageValue}%");

                    // 4. Logika uziemienia silnika
                    if (damageValue > 75)
                    {
                        if (reviewEntity.Contains("crXXX_silnikid"))
                        {
                            EntityReference engineRef = reviewEntity.GetAttributeValue<EntityReference>("crXXX_silnikid");
                            
                            Entity engineToUpdate = new Entity(engineRef.LogicalName, engineRef.Id);
                            // Ustawiamy status na "Uziemiony" (np. wartość 2, zależnie od Twoich ustawień)
                            engineToUpdate["crXXX_status"] = new OptionSetValue(2); 

                            service.Update(engineToUpdate);
                            tracingService.Trace($"Silnik {engineRef.Name} zablokowany (Critical Damage).");
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                tracingService.Trace($"Błąd krytyczny wtyczki: {ex.Message}");
                throw new InvalidPluginExecutionException($"Błąd AeroMaintenance: {ex.Message}");
            }
        }
    }
}