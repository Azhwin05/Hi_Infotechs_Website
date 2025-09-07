export default function ServicesSection() {
    const services = [
        {
            title: "Corporate Photography",
            description:
                "Professional photography for corporate events, conferences, team building activities, and business portraits that capture your brand's essence.",
            icon: "📷",
        },
        {
            title: "Photo Booth Setup",
            description:
                "Interactive photo booths for events with custom props, backdrops, and instant printing options to engage your guests.",
            icon: "📹",
        },
        {
            title: "360° Video Shoot",
            description:
                "Immersive 360-degree video production for virtual tours, events, and interactive experiences that transport viewers.",
            icon: "360°",
        },
        {
            title: "Drone Photography",
            description:
                "Aerial photography and videography services providing unique perspectives and breathtaking views from above.",
            icon: "🚁",
            comingSoon: true,
        },
        {
            title: "Film Production",
            description:
                "Professional film and short film production services including cinematography, editing, and post-production with cinematic quality.",
            icon: "🎥",
        },
        {
            title: "Event Coverage",
            description:
                "Comprehensive photography and videography coverage for weddings, parties, and special occasions that preserve your memories.",
            icon: "⏰",
        },
    ];

    return (
        <section
            id="services"
            className="min-h-screen px-4 py-20 bg-gray-100 text-black"
        >
            <div className="text-center mb-12">
                <span className="uppercase text-xs font-semibold tracking-wider text-purple-600">
                    What We Offer
                </span>
                <h2 className="text-4xl font-bold mt-2 text-yellow-500">Our Services</h2>
                <p className="text-gray-700 max-w-2xl mx-auto mt-4">
                    We offer a comprehensive range of professional photography and
                    videography services tailored to meet your specific needs and vision.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                {services.map((service, index) => (
                    <div
                        key={index}
                        className="bg-white border border-neutral-200 p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
                    >
                        <div className="text-4xl mb-4">{service.icon}</div>
                        <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                        <p className="text-gray-600 mb-4">{service.description}</p>
                        {service.comingSoon && (
                            <span className="inline-block px-3 py-1 text-xs font-medium bg-yellow-300 text-black rounded-full">
                                COMING SOON
                            </span>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}
