const sendResponse = (res, status, message, success, data = null) => {
  res.status(status).json({
    message,
    data,
    time: new Date().toISOString(),
    success: success,
  });
};

export default sendResponse;
