import logging
import traceback

logger = logging.getLogger('pms')


class ErrorTrackingMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        try:
            response = self.get_response(request)
            return response
        except Exception as e:
            self.process_exception(request, e)
            raise e

    def process_exception(self, request, exception):
        error_msg = f'Exception occurred in {request.path}: {str(exception)}'
        logger.error(error_msg)
        logger.error(traceback.format_exc())

        # Here you would typically send to Sentry or another tracking service
        # if not settings.DEBUG:
        #     sentry_sdk.capture_exception(exception)

        return None
