export default function Section2() {
    const devices = [
        { name: "GATE (COM1)", message: "Connected", code: 1 },
        { name: "READER IN", message: "(100) SAM Problem", code: 3},
        { name: "READER OUT", message: "(101) Reader Not Detected", code: 4 },
        { name: "KONTROLER (COM3)", message: "Disconected", code: 0 },
        { name: "SNMP", message: "Disconnect", code: 0 },
        { name: "SERVER STASIUN", message: "Connected", code: 1 },
        { name: "LIB JLI", message: "OK (2.34.3-prod)", code: 2 },
    ]
    const textColors = ["text-gray-600", "text-green-600", "text-blue-600", "text-red-600", "text-yellow-600"]
    const bgColors = ["bg-gray-600/5", "bg-green-600/5", "bg-blue-600/5", "bg-red-600/5", "bg-yellow-600/5"]

    const payments = [
        { sam: "LRT", in: "", out: "" },
        { sam: "BNI", in: "", out: "" },
        { sam: "BRI", in: "ok", out: "" },
        { sam: "MANDIRI", in: "", out: "" },
        { sam: "BCA", in: "ok", out: "" },
        { sam: "DKI", in: "", out: "" },
        { sam: "KMT", in: "", out: "" },
    ]

    return (
        <div className="flex gap-4">
            <div className="mx-auto rounded-xl bg-white outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 w-full">
                <div className="p-4">
                    <p className="text-gray-500 dark:text-gray-400 text-xs">Status Device</p>
                    <ul className="flex flex-col gap-2">
                        { devices.map((item, id) => {
                            const color = textColors[item.code]
                            const background = bgColors[item.code]
                            return (
                                <li key={`device_${id}`}>
                                    <div className="flex w-full items-center justify-between">
                                        <p className="font-medium text-black dark:text-white">{item.name}</p>
                                        <div className={`${background} px-3 py-1 rounded ${color}`}>
                                            <p className="font-medium text-sm">{item.message}</p>
                                        </div>
                                    </div>
                                </li>
                            )
                        }) }
                    </ul>
                </div>
            </div>
            <div className="mx-auto rounded-xl bg-white outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 w-full">
                <div className="p-4 flex flex-col gap-2">
                    <div className="flex justify-between">
                        <div className="w-40">
                                <p className="text-sm text-gray-500">SAM</p>
                            </div>
                            <div className="w-40 justify-items-center">
                                <p className="text-sm text-gray-500">IN</p>
                            </div>
                            <div className="w-40 justify-items-center">
                                <p className="text-sm text-gray-500">OUT</p>
                            </div>
                    </div>
                    { payments.map((item, id) => {
                        const ioColor = !!item.in || !!item.out ? "bg-green-600/5 text-green-600" : "bg-yellow-600/5 text-yellow-600"

                        return (
                            <div key={`item-${id}`} className="flex justify-between">
                                <div className="w-40">
                                    <p className="font-medium text-black">{item.sam}</p>
                                </div>
                                <div className="w-40 justify-items-center">
                                    <p className={`font-medium text-black ${ioColor}`}>{item.in?.toUpperCase() || "N/A"}</p>
                                </div>
                                <div className="w-40 justify-items-center">
                                    <p className={`font-medium text-black ${ioColor}`}>{item.out?.toUpperCase() || "N/A"}</p>
                                </div>
                            </div>
                        )
                    }) }
                </div>
            </div>
        </div>
    )
}