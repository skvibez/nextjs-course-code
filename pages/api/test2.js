export default function handler(req, res) {
  res.status(200).json({
    message: 'Test API route /test2 is working!',
    method: req.method,
    timestamp: new Date().toISOString(),
  });
}
