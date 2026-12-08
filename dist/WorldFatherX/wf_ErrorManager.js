class ErrorManagerClass {
    constructor() { }
    setIfExists(value, message = "unknown required error") {
        if (value == null) {
            throw new wf_ValidationError(message);
        }
        return value;
    }
    testIfExists(value, message = "unknown required error") {
        if (value == null) {
            throw new wf_ValidationError(message);
        }
    }
    throwError(message = "unknown required error") {
        throw new wf_DefaultError(message);
    }
}
class wf_DefaultError extends Error {
    field;
    constructor(message, field) {
        super(message);
        this.field = field;
        this.name = 'wf_DefaultError';
        Object.setPrototypeOf(this, wf_DefaultError.prototype);
    }
}
class wf_ValidationError extends Error {
    field;
    constructor(message, field) {
        super(message);
        this.field = field;
        this.name = 'wf_ValidationError';
        Object.setPrototypeOf(this, wf_ValidationError.prototype);
    }
}
export const ErrorManager = new ErrorManagerClass();
//# sourceMappingURL=wf_ErrorManager.js.map