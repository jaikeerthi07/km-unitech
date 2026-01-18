import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-deep-green text-white py-8 border-t border-white/10">
            <div className="container text-center">
                <p className="mb-2">&copy; {new Date().getFullYear()} KM Universal Tech Solutions. All rights reserved.</p>
                <div className="flex justify-center gap-4 text-sm text-green-200">
                    <a href="#" className="hover:text-yellow-400">Privacy Policy</a>
                    <a href="#" className="hover:text-yellow-400">Terms of Service</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
