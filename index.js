exports.stripeWebhook = functions.https.onRequest(async (req, res) => {
  const event = req.body;
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const vendorId = session.metadata.vendorId;
    const credits = parseInt(session.metadata.credits, 10);
    const vendorRef = admin.firestore().doc(`vendors/${vendorId}`);
    await vendorRef.update({
      walletBalance: admin.firestore.FieldValue.increment(credits)
    });
    await admin.firestore().collection('transactions').add({
      vendorId,
      amount: credits,
      type: 'credit',
      date: admin.firestore.FieldValue.serverTimestamp(),
    });
  }
  res.json({ received: true });
});