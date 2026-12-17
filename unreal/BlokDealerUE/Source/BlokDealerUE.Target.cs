using UnrealBuildTool;
public class BlokDealerUETarget : TargetRules
{
	public BlokDealerUETarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Game;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("BlokDealerUE");
	}
}
