import LegalLayout from '../components/legalLayout';
import '../styles/terms.css'

function Terms() {
    const sections = [
        'About WordWise',
        'Using Our Website',
        'Accounts',
        'Educational Content',
        'Intellectual Property',
        'Third-Party Services',
        'Privacy',
        'Availability',
        'Limitation of Liability',
        'Changes to These Terms',
        'Contact Us'
    ];

    return (
        <LegalLayout
            title='Terms of use'
            label='TERMS OF USE'
            sections={sections}
        >
            <p className='legalIntro'>
                Welcome to WordWise. These terms explain the rules
                for using our website and learning features.
            </p>

            {sections.map((section, index) => (
                <section
                    id={`section-${index + 1}`}
                    className='legalSection'
                    key={section}
                >
                    <h2>{String(index + 1).padStart(2, '0')}. {section}</h2>

                    {index === 0 && (
                        <>
                            <p>
                                WordWise is an educational website designed
                                to help learners improve their English
                                vocabulary through learning activities,
                                games, and other interactive features.
                            </p>

                            <p>
                                WordWise is currently an educational
                                project created by students.
                            </p>
                        </>
                    )}

                    {index === 1 && (
                        <>
                            <p>
                                You may use WordWise for personal learning,
                                educational activities, and other lawful
                                purposes.
                            </p>

                            <ul>
                                <li>Use the website respectfully.</li>
                                <li>Avoid disrupting website features.</li>
                                <li>
                                    Do not attempt unauthorized access
                                    to accounts or systems.
                                </li>
                                <li>
                                    Do not misuse website content or
                                    functionality.
                                </li>
                            </ul>
                        </>
                    )}

                    {index === 2 && (
                        <p>
                            If you create an account, you are responsible
                            for keeping your login information secure.
                            Do not use another person's account without
                            permission.
                        </p>
                    )}

                    {index === 3 && (
                        <p>
                            WordWise provides vocabulary, explanations,
                            activities, and learning materials for
                            educational purposes. We try to make our
                            content accurate, but errors may occur.
                        </p>
                    )}

                    {index === 4 && (
                        <p>
                            Original WordWise content, designs, graphics,
                            and code belong to their respective creators
                            unless otherwise stated. Please do not
                            redistribute or commercially use them
                            without permission.
                        </p>
                    )}

                    {index === 5 && (
                        <p>
                            WordWise may rely on third-party services
                            to host or support its features. Those
                            services may have their own terms and
                            policies.
                        </p>
                    )}

                    {index === 6 && (
                        <p>
                            Information collected through WordWise
                            will be handled according to our Privacy
                            Policy.
                        </p>
                    )}

                    {index === 7 && (
                        <p>
                            We aim to keep WordWise available, but
                            we cannot guarantee uninterrupted access
                            or that every feature will always work.
                        </p>
                    )}

                    {index === 8 && (
                        <p>
                            WordWise is provided for educational
                            purposes. To the extent permitted by law,
                            its creators are not responsible for losses
                            arising from the use or inability to use
                            the website.
                        </p>
                    )}

                    {index === 9 && (
                        <p>
                            These terms may be updated as WordWise
                            develops. Updated versions will be
                            published on this page.
                        </p>
                    )}

                    {index === 10 && (
                        <p>
                            Questions about these terms? Contact us
                            at <a href='mailto:YOUR_EMAIL_HERE'>
                                YOUR_EMAIL_HERE
                            </a>.
                        </p>
                    )}
                </section>
            ))}
        </LegalLayout>
    );
}

export default Terms;
