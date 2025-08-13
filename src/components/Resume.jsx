export default function Resume({data}){
    return (
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-[800px] min-h-[1000px]">
            <div className="flex flex-col gap-6">
                <div className="border-b-2 border-gray-200 pb-6">
                    <h1 className="text-3xl font-bold text-gray-800 mb-2">{data.genInfo.name}</h1>
                    <div className="text-gray-600">
                        <p className="mb-1">{data.genInfo.email}</p>
                        <p>{data.genInfo.number}</p>
                    </div>
                </div>

                <div className="mb-6">
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Education</h2>
                    <div className="mb-4">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold text-gray-700">{data.education.schoolName}</h3>
                                <p className="text-gray-600">{data.education.degree}</p>
                            </div>
                            <p className="text-gray-500 text-sm">
                                {data.education.dateStart} - {data.education.dateEnd}
                            </p>
                        </div>
                    </div>
                </div>

                <div>
                    <h2 className="text-xl font-bold text-gray-800 mb-4">Experience</h2>
                    {data.experience.map((company, index) => (
                        <div key={index} className="mb-6">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-gray-700">{company.companyName}</h3>
                                    <p className="text-gray-600 font-medium">{company.position}</p>
                                </div>
                                <p className="text-gray-500 text-sm">
                                    {company.dateStart} - {company.dateEnd}
                                </p>
                            </div>
                            <p className="text-gray-600 mt-2">{company.responsibility}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}