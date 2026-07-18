class ErrorHelper extends Error {

    constructor(status, message) {
        super(message);

        this.status = status;

        switch (status) {
            case 400:
                this.name = 'BadRequestError';
                this.defaultMessage = 'Bad Request';
                break;

            case 401:
                this.name = 'UnauthorizedError';
                this.defaultMessage = 'Unauthorized';
                break;

            case 403:
                this.name = 'ForbiddenError';
                this.defaultMessage = 'Forbidden';
                break;

            case 404:
                this.name = 'NotFoundError';
                this.defaultMessage = 'Not Found';
                break;

            default:
                this.name = 'ServerError';
                this.defaultMessage = 'Internal Server Error';
        }

        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ErrorHelper;