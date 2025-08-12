export default function Resume({data}){
    return (
        <div className="flex flex-col gap-4 h-[500px] w-1/3 text-[0.7rem] overflow-y-scroll border-1 border-black p-2">
            <div className="flex justify-between items-center">
                <p>{data.genInfo.name}</p>
                <div>
                    <p>{data.genInfo.email}</p>
                    <p>{data.genInfo.number}</p>
                </div>
            </div>
            <hr></hr>
            <div>
                <h1 className="text-center font-bold">Education</h1>
                <div className="flex justify-between items-center">
                    <div>
                        <p className="font-bold">{data.education.schoolName}</p>
                        <p className="font-bold">{data.education.degree}</p>
                    </div>
                    <div>
                        <p>{data.education.dateStart} - {data.education.dateEnd}</p>
                    </div>
                </div>
            </div>
            <div>
                <h1 className="text-center font-bold">Experience</h1>
                {data.experience.map((company) => {
                    return (
                        <div>
                            <div className="flex justify-between items-center">
                                <div>
                                    <p className="font-bold">{company.companyName}</p>
                                    <p className="font-bold">{company.position}</p>
                                </div>
                                <div>
                                    <p>{company.dateStart} - {company.dateEnd}</p>
                                </div>
                            </div>
                            <div>
                                <p className="ml-6">- {company.responsibility}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}