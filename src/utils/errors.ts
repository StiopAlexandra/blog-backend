type ErrorDetail = { path: string; message: string }

class AppError extends Error {
	statusCode: number
	errors: ErrorDetail[] | undefined

	constructor(message: string, statusCode: number, errors?: ErrorDetail[]) {
		super(message)
		this.statusCode = statusCode
		this.errors = errors

		Object.setPrototypeOf(this, AppError.prototype)
	}
}

class NotFoundError extends AppError {
	constructor(message = "Resource not found", errors?: ErrorDetail[]) {
		super(message, 404, errors)
	}
}

class UnauthorizedError extends AppError {
	constructor(message = "Unauthorized", errors?: ErrorDetail[]) {
		super(message, 401, errors)
	}
}

class BadRequestError extends AppError {
	constructor(message = "Bad request", errors?: ErrorDetail[]) {
		super(message, 400, errors)
	}
}

class ForbiddenError extends AppError {
	constructor(message = "Limit reached", errors?: ErrorDetail[]) {
		super(message, 403, errors)
	}
}

class BadGatewayError extends AppError {
	constructor(message = "Bad Gateway", errors?: ErrorDetail[]) {
		super(message, 502, errors)
	}
}

class ServiceUnavailableError extends AppError {
	constructor(message = "Service Unavailable", errors?: ErrorDetail[]) {
		super(message, 503, errors)
	}
}

export {
	AppError,
	BadGatewayError,
	NotFoundError,
	UnauthorizedError,
	BadRequestError,
	ForbiddenError,
	ServiceUnavailableError,
}
