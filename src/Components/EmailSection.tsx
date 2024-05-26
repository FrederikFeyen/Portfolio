"use client";
import {Image, Link, Textarea} from '@nextui-org/react'
import {useState} from 'react'


const EmailSection = () => {
    const [emailSubmitted, setEmailSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = {
            email: e.target.email.value,
            subject: e.target.subject.value,
            message: e.target.message.value,
        };
        const JSONdata = JSON.stringify(data);
        const endpoint = "/api/send";

        // Form the request for sending data to the server.
        const options = {
            // The method is POST because we are sending data.
            method: "POST",
            // Tell the server we're sending JSON.
            headers: {
                "Content-Type": "application/json",
            },
            // Body of the request is the JSON data we created above.
            body: JSONdata,
        };

        const response = await fetch(endpoint, options);
        const resData = await response.json();
        console.log(resData);

        if (response.status === 200) {
            console.log("Message sent.");
            setEmailSubmitted(true);
        }
    };
    return (
        <section className="container">
            <div>
                <p className="text-xl font-bold my-2">Lets' Connect</p>
           
                   <p className="mb-4 max-w-md">For any questions or job opportunity's contact me on linked in or send me a mail at Frederik.Feyen@gmail.com!</p>
                     <div className="socials flex flex-row gap-2">
                       <Link href="https://github.com/FrederikFeyen"><Image className="w-10 h-10" src="src/assets/Images/untitled-1__9__4x.png" alt="Github Icon"/></Link>
                      <Link href="https://www.linkedin.com/in/frederik-feyen-89a93a193/"><Image  className="w-10 h-10" src="src/assets/Images/images.png" alt="Linkedin Icon"/></Link>
                    </div>
               </div>
        </section>
    )
}

export default EmailSection
