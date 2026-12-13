// IP address of the computer that runs WildFly: replace it with the address of your computer.
// The phone and the computer must be connected to the same Wi-Fi network.
const SERVER = "http://192.168.1.5:8080";

const ENDPOINT = `${SERVER}/translator-rest-service/restapi/translator/translate`;
const USERNAME = "Test";
const PASSWORD = "Pwd123#4";

// Calls the translate() method of the TranslatorResource REST endpoint
export async function translate(text) {
  let response;
  try {
    response = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Basic " + btoa(`${USERNAME}:${PASSWORD}`) // basic authentication
      },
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
