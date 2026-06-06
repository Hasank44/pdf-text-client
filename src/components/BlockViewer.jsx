import { memo } from "react";

const BlockViewer = ({ result, }) => {
    const blocks = result?.data?.blocks || [];
    return (
        <div className="space-y-3">
            <h2 className="text-xl font-semibold"> Extracted Blocks </h2>
            <div className="grid gap-5">
                {blocks.map( ( block, index ) => (
                        <div key={ block.id || index }
                            className=" rounded-xl border border-blue-500/20 bg-white/5 p-3 backdrop-blur-xl"
                        >
                            <div className="mb-4 flex flex-wrap gap-3">
                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                                    ID:{" "}{block.id ?? index}
                                </span>
                                <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                                    Type: {" "} {block.type || "text"}
                                </span>
                            </div>
                            {block.coordinates && (
                                <div className="mb-4 text-xs text-slate-500">
                                    Coordinates: {" "} {
                                        JSON.stringify(
                                            block.coordinates
                                        )}
                                </div>
                            )}
                            <div className="rounded-2xl bg-black/30 p-4 whitespace-pre-wrap text-slate-300">
                                {block.text}
                            </div>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default memo( BlockViewer );