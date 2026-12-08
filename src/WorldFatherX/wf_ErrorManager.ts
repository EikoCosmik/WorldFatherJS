class ErrorManagerClass
{
	public constructor() {}

	public setIfExists(value: any, message: string = "unknown required error"): any
	{
		if (value == null)
		{
			throw new wf_ValidationError(message);
		}
		return value;
	}
	
	public testIfExists(value: any, message: string = "unknown required error"): void
	{
		if (value == null)
		{
			throw new wf_ValidationError(message);
		}
	}
	
	public throwError(message: string = "unknown required error"): void
	{
		throw new wf_DefaultError(message);
	}
}

class wf_DefaultError extends Error
{
	constructor(message: string, public field?: string)
	{
		super(message);
		this.name = 'wf_DefaultError';
		Object.setPrototypeOf(this, wf_DefaultError.prototype);
	}
}

class wf_ValidationError extends Error
{
	constructor(message: string, public field?: string)
	{
		super(message);
		this.name = 'wf_ValidationError';
		Object.setPrototypeOf(this, wf_ValidationError.prototype);
	}
}

export const ErrorManager = new ErrorManagerClass();