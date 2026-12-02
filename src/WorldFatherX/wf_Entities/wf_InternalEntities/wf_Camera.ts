import { Entity } from "../wf_Entity/wf_Entity.js";

export class CameraEntity extends Entity
{
	override _update(dt: number, parentalOverride: boolean = false): void {}
	cameraUpdate(dt: number)
	{
		super._update(dt, true);
	}
}