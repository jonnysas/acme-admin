# acme-admin

A tiny example for Yonatan Sason's article in The New Stack on code review's address problem. Nothing here is real company code.

An admin app that depends on `@acme/payments` 2.3.0 from [acme-payments](https://github.com/jonnysas/acme-payments) and turns a payment's status into a label for the support team. Its `switch` handles `"paid"` and sends everything else to "Payment declined".

To see what a change in `acme-payments` does to this app, follow the steps in that repository's README.
