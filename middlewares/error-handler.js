export default function (err, req, res, next) {
  res.status(err.status || 500).send({ success: false, data: {}, message: err.message || 'Error' });
}
