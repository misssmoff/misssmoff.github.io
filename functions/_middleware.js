export async function onRequest(context) {
  const auth = context.request.headers.get("Authorization");

  const username = context.env.BASIC_USER;
  const password = context.env.BASIC_PASS;

  let valid = false;

  if (auth?.startsWith("Basic ") && username && password) {
    try {
      const decoded = atob(auth.slice(6));
      const separator = decoded.indexOf(":");

      if (separator !== -1) {
        const enteredUser = decoded.slice(0, separator);
        const enteredPass = decoded.slice(separator + 1);

        valid =
          enteredUser === username &&
          enteredPass === password;
      }
    } catch {
      valid = false;
    }
  }

  if (!valid) {
    return new Response("Password required", {
      status: 401,
      headers: {
        "WWW-Authenticate": 'Basic realm="Sarah Moffat"',
        "Cache-Control": "no-store"
      }
    });
  }

  return context.next();
}
