import {Image, Link} from '@nextui-org/react'


const EmailSection = () => {
    return (
        <section className="grid md:grid-cols-2 my-12 md:my-12 py-24 gap-4">
            <div>
                <p className="text-xl font-bold my-2">Lets' Connect</p>
                   <p className="mb-4 max-w-md">Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                   At error facilis impedit iusto nam numquam odit pariatur placeat quasi repellendus.</p>
                     <div className="socials flex flex-row gap-2">
                       <Link href="https://github.com/FrederikFeyen"><Image className="w-10 h-10" src="src/assets/Images/untitled-1__9__4x.png" alt="Github Icon"/></Link>
                      <Link href="https://www.linkedin.com/in/frederik-feyen-89a93a193/"><Image  className="w-10 h-10" src="src/assets/Images/images.png" alt="Linkedin Icon"/></Link>
                    </div>
               </div>
                <div>
                   <form className="flex flex-col gap-4">
                     <label htmlFor="email" className="block mb-2 text-sm font-medium">
                         Your email
                     </label>
                     <input
                     type="email"
                     id="email"
                     className="border placeholder text-sm rounded-lg block w-full p-2,5"
                     required
                     placeholder="jacob@gmail.com"/>
                 </form>
            </div>
        </section>
    )
}

export default EmailSection
