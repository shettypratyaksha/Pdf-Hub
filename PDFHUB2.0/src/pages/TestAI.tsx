import { useState } from "react";
import { askAI } from "../services/aiServices";

export default function TestAI() {

  const [question,setQuestion] =
    useState("");

  const [answer,setAnswer] =
    useState("");

  const send = async () => {

    const data =
      await askAI(question);

    setAnswer(data.reply);
  };

  return (
    <div>

      <input
        value={question}
        onChange={(e)=>
          setQuestion(
            e.target.value
          )
        }
      />

      <button onClick={send}>
        Ask
      </button>

      <p>{answer}</p>

    </div>
  );
}