"use client";
import {Image, Link} from '@nextui-org/react'
import Github from '../assets/images/github.png'
import LinkedIn from '../assets/images/linkedin.png'



const EmailSection = () => {
   
    return (
        <section className="container">
            <div>
                <p className="text-xl font-bold my-2">Lets' Connect</p>
           
                   <p className="mb-4 max-w-md">For any questions or job opportunity's contact me on linked in or send me a mail at Frederik.Feyen@gmail.com!</p>
                     <div className="socials flex flex-row gap-2">
                       <Link href="https://github.com/FrederikFeyen"><Image className="w-10 h-10" src={Github} alt="Github Icon"/></Link>
                      <Link href="https://www.linkedin.com/in/frederik-feyen-89a93a193/"><Image  className="w-10 h-10" src={LinkedIn} alt="Linkedin Icon"/></Link>
                    </div>
               </div>
        </section>
    )
}

export default EmailSection
