const ENDPOINT = "http://localhost:8080/translator-rest-service/restapi/translator/translate";
const USERNAME = "Test";
const PASSWORD = "Pwd123#4";

// Calls the translate() method of the TranslatorResource REST endpoint
async function translate(text) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Basic " + btoa(`${USERNAME}:${PASSWORD}`) // basic authentication
      },
      credentials: "omit", // if the password is wrong, Chrome must not open its own login window
      body: JSON.stringify({ text: text })
    });
  } catch (error) {
    throw new Error("Cannot reach the REST service. Is WildFly running?");
  }

  if (response.status === 401) {
    throw new Error("Wrong username or password.");
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error);
  }
  return data.translation;
}
