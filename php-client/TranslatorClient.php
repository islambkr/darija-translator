<?php

// Calls the translate() method of the TranslatorResource REST endpoint
class TranslatorClient
{
    private const URL = "http://localhost:8080/translator-rest-service/restapi/translator/translate";

    private string $username;
    private string $password;

    public function __construct(string $username, string $password)
    {
        $this->username = $username;
        $this->password = $password;
    }

    public function translate(string $text): string
    {
        $curl = curl_init(self::URL);
        curl_setopt_array($curl, [
            CURLOPT_POST => true,
            CURLOPT_USERPWD => $this->username . ":" . $this->password, // basic authentication
            CURLOPT_HTTPHEADER => ["Content-Type: application/json"],
            CURLOPT_POSTFIELDS => json_encode(["text" => $text]),
            CURLOPT_RETURNTRANSFER => true, // return the response instead of printing it
            CURLOPT_TIMEOUT => 150,
        ]);

        $body = curl_exec($curl);
        if ($body === false) {
            throw new Exception("Cannot reach the REST service. Is WildFly running?");
        }

        $status = curl_getinfo($curl, CURLINFO_RESPONSE_CODE);
        if ($status === 401) {
            throw new Exception("Wrong username or password.");
        }

        $data = json_decode($body, true);
        if ($status !== 200) {
            throw new Exception($data["error"] ?? "HTTP error: $status");
        }

        return $data["translation"];
    }
}
