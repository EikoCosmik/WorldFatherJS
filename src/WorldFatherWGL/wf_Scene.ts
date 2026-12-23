import { Entity } from "./wf_Entities/wf_Entity.js";
import { ErrorManager } from "./wf_ErrorManager.js";
import { WorldFatherGL } from "./WorldFatherGL.js";

export class Scene
{
	public entities: Entity[] = [];
	public worldfather: WorldFatherGL;

	constructor(inherited: Record<string, any> = {})
	{
		this.worldfather = inherited["_engine"];
		this.addEntity(Entity);
	}	

	_update(dt: number)
	{
		for (let i = this.entities.length - 1; i > -1; i--)
		{
			const entity = ErrorManager.setIfExists(this.entities[i], `wf_Scene._draw(): this.entities[i] did not exist, setting const entity`);
			entity._update(dt);
		};
	}

	_draw(gl: WebGL2RenderingContext)
	{
		gl.viewport(0, 0, this.worldfather.screenWidth, this.worldfather.screenHeight);
		gl.clearColor(0.08, 0.09, 0.12, 1);
		gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
		gl.useProgram(this.worldfather.program);
		for (let i = this.entities.length - 1; i > -1; i--)
		{
			const entity = ErrorManager.setIfExists(this.entities[i], `wf_Scene._draw(): this.entities[i] did not exist, setting const entity`);
			entity._draw(gl);
		};
	}

	// #region ============================================================
	// #region =================| Object Helpers |=========================
	// #region ============================================================

	//removeEntity(index: number, layer: Object[], entity: Entity): void
	//{
	//	layer.splice(index, 1);
	//	//if (this.importantObjects[entity.name] != undefined) delete this.importantObjects[entity.name];
	//	// if (this.clickableObjects[entity.clickableID]) delete this.clickableObjects[entity.clickableID];
	//	entity._onDeath();
	//}
	

	addEntity(entity: typeof Entity, entityOverrides: Record<string, any> = {})
	{
		entityOverrides["_engine"] = this.worldfather;
		entityOverrides["scene"] = this;

		const newEntity = new entity(entityOverrides);

		//if (entityOverrides["name"] != null) this._importantObjects[entityOverrides["name"]] = newEntity;
		//if (entityOverrides["useClick"] != null) this._clickableObjects[entityOverrides["name"]] = newEntity;

		this.entities.push(newEntity);

		//newEntity._initialise();
	}

	// #endregion ==============| Object Helpers |=========================
}