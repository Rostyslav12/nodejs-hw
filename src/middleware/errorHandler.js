import multer from 'multer';

const errorHandler = (err, req, res, next) => {
  let status = err.status || err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      status = 400;
      message = 'File size must not exceed 2MB';
    } else {
      status = 400;
    }
  }

  res.status(status).json({
    status,
    message,
  });
};

export default errorHandler;
