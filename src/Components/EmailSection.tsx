"use client";
import { Image, Link } from '@nextui-org/react'
import Github from '../assets/images/github.png'
import LinkedIn from '../assets/images/linkedin.png'

const EmailSection = () => {
    return (
        <section className="flex flex-col items-center justify-center min-h-[70vh] py-12 lg:py-24 px-4">
            <div className="max-w-4xl w-full text-center">
                {/* Heading with similar style to Home Page */}
                <h1 className="mb-8 text-5xl lg:text-7xl font-extrabold tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
                        Let's Connect
                    </span>
                </h1>

                {/* Larger, centered description */}
                <p className="text-xl lg:text-3xl text-default-600 mb-12 leading-relaxed max-w-2xl mx-auto">
                    I'm always open to new opportunities, collaborations, or just a friendly chat. 
                    Feel free to reach out via LinkedIn or email!
                </p>

                {/* Contact Card */}
                <div className="bg-emerald-50/30 dark:bg-emerald-900/10 border-2 border-emerald-100 dark:border-emerald-900/30 rounded-3xl p-8 lg:p-12 mb-12 shadow-sm">
                    <p className="text-2xl lg:text-4xl font-bold mb-4 text-emerald-600 dark:text-emerald-400">
                        Frederik.Feyen@gmail.com
                    </p>
                    <p className="text-lg text-default-500 mb-8">
                        Drop me an email or find me on social media
                    </p>

                    <div className="flex flex-row justify-center gap-8">
                        <Link 
                            href="https://github.com/FrederikFeyen" 
                            isExternal 
                            className="hover:scale-110 transition-transform"
                        >
                            <div className="bg-white dark:bg-default-100 p-4 rounded-full shadow-md">
                                <Image className="w-12 h-12" src={Github} alt="Github Icon" />
                            </div>
                        </Link>
                        <Link 
                            href="https://www.linkedin.com/in/frederik-feyen-89a93a193/" 
                            isExternal 
                            className="hover:scale-110 transition-transform"
                        >
                            <div className="bg-white dark:bg-default-100 p-4 rounded-full shadow-md">
                                <Image className="w-12 h-12" src={LinkedIn} alt="Linkedin Icon" />
                            </div>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default EmailSection
