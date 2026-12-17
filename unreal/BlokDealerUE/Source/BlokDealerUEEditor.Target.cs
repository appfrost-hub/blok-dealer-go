using UnrealBuildTool;
public class BlokDealerUEEditorTarget : TargetRules
{
	public BlokDealerUEEditorTarget(TargetInfo Target) : base(Target)
	{
		Type = TargetType.Editor;
		DefaultBuildSettings = BuildSettingsVersion.Latest;
		IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
		ExtraModuleNames.Add("BlokDealerUE");
	}
}
