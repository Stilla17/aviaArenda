import React from 'react'

const Footer = () => {
    return (
        <div className='bg-[#021A30]'>
            <footer className="footer flex justify-between pe-70 ps-70 sm:footer-horizontal bg-[#E5ECF1] text-black p-10">
                <nav>
                    <h6 className="footer-title text-3xl transition-all duration-300 hover:text-[#45fc54] ">JETS</h6>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Branding</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Design</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Marketing</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Advertisement</a>
                </nav>
                <nav className='pt-3'>
                    <h6 className="footer-title transition-all duration-300 hover:text-[#45fc54] ">Company</h6>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">About us</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Contact</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Jobs</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Press kit</a>
                </nav>
                <nav className='pt-5'>
                    <h6 className="footer-title transition-all duration-300 hover:text-[#45fc54] ">Legal</h6>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Terms of use</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Privacy policy</a>
                    <a className="link link-hover transition-all duration-300 hover:text-[#45fc54] ">Cookie policy</a>
                </nav>
            </footer>
        </div>
    )
}

export default Footer