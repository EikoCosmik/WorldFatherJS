//import { Entity } from "../../WorldFatherX/wf_Entities/wf_Entity/wf_Entity.js";
import { BackButton } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_BackButton.js";
import { DevEntity } from "../../WorldFatherX/wf_Entities/wf_InternalEntities/wf_DevEntity.js";
//import { ErrorManager } from "../../WorldFatherX/wf_ErrorManager.js";
import { Scene } from "../../WorldFatherX/wf_Scenes/wf_Scene.js";

export class saveLoad extends Scene
{
	override onSetup(): void
	{
		this.addEntity(BackButton, { layer: "_topUI", targetScene: "TestScenes" });
		this.addEntity(DevEntity, { name: "DevEntity", layer: "_topUI", useDraw: false });
	}

	override onKeyEvent(code: string, action: string)
	{
		if (code == "KeyB" && action == "down") this.save();
	}

	save()
	{
		const saveObj: Record<any, any>= {};

		(Object.keys(this) as Array<keyof this>).forEach((key) =>
		{
			const value = this[key];
			switch (key)
			{
				case "_WorldFather":
				case "_collisionGrid":
					break;
				case "_layers":
					// const safeLayers: Record<string, Entity[]> = ErrorManager.setIfExists(value, `wf_Scene._draw(): layer[i] did not exist, setting const entity`);
					// Object.entries(safeLayers).forEach(([key, layer]) =>
					// {
					// 	for (let i = layer.length - 1; i > -1; i--)
					// 	{
					// 		const entity = ErrorManager.setIfExists(layer[i], `wf_Scene._draw(): layer[i] did not exist, setting const entity`);
					// 		entity._WorldFather = undefined;
					// 		entity._Scene = undefined;
					// 		entity._parent = undefined;
					// 		entity._entityReference = undefined;
					// 		console.log(entity);
					// 		layer[i] = entity;
					// 	};
					// });
					break;
				case "_importantObjects":
					break;
				case "_clickableObjects":
					break;
				default:
					saveObj[key] = value;
					break;
			}
		});

		console.log(saveObj);
	}
}