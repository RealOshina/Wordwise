
import { ReactNode } from 'react';
import NavigationBar from './navigationbar';
import Footer from './footer';

interface LegalLayoutProps {
    title: string;
    label: string;
    children: ReactNode;
    sections: string[];
}

function LegalLayout({ title, label, children, sections }: LegalLayoutProps) {
    return (
        <div className='legalPage'>
            <NavigationBar />

            <div className='legalLayout'>
                <aside className='legalSidebar'>
                    <p className='legalSidebarTitle'>{label}</p>

                    <a href='#overview' className='legalSidebarLink'>
                        Overview
                    </a>

                    {sections.map((section, index) => (
                        <a
                            href={`#section-${index + 1}`}
                            className='legalSidebarLink'
                            key={section}
                        >
                            {section}
                        </a>
                    ))}
                </aside>

                <main className='legalContent'>
                    <div className='legalHeader'>
                        <p className='legalLabel'>WORDWISE • LEGAL</p>
                        <h1>{title}</h1>
                        <p className='legalUpdated'>
                            Last updated: December 1, 2026
                        </p>
                    </div>

                    <section id='overview' className='legalOverview'>
                        {children}
                    </section>
                </main>
            </div>

            <Footer />
        </div>
    );
}

export default LegalLayout;
