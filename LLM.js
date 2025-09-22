import { GoogleGenAI } from "@google/genai";
import readlinesync from 'readline-sync';//for this first we have to run npm i readline-sync nad then import the read line syncin order to generate the
//result based on terminal data take input also

const ai = new GoogleGenAI({apiKey:"AIzaSyABf9b84IMu8YJo7wHc1pWJ5QDWRqzvC1M"});//api keys help in providing the paid users with more functionality as compared to free users
//api keys help in knowing who is accesing the data tracking how many questions asked


const History=[]//it will maintain the history

async function Chatting(userProblem) {
    History.push({
        role:'user',
        parts:[{text:userProblem}]
    })
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    //this main function will tell about the model as well as the question the user want to ask
    contents:History //[
        // {
        //     role:'user',//i will be the user as i will ask the question
        //     parts:[{text:"Hi sugar pie ,THis side your big sister Megha"}]
        // },
        // {
        //   role:'model',//i will be the user as i will ask the question
        //     parts:[{text:"hello didi kaise ho aap"}]  
        // },
        // {
        //      role:'user',//i will be the user as i will ask the question
        //     parts:[{text:"what is my name"}] 
        // },
    //]
  });
   History.push({
        role:'model',
        parts:[{text:response.text}]
    })
  console.log(response.text);//this will print the answer which the upper response will give
}
async function main(){
     const userProblem = readlinesync.question("Ask me anything--->")//USER QUESTION
     await Chatting(userProblem);
     main();//TO have a backup of the memory

}
main();