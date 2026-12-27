// One response shape for every successful request.
export default function sendSuccess(res, message, data = {}, status = 200) {
  res.status(status).json({ success: true, message, data });
}
