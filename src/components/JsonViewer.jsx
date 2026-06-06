import { memo, useMemo, } from "react";
import { FiCopy, FiMinimize2, FiMaximize2, } from "react-icons/fi";
import JsonTreeNode from "./JsonTreeNode";

const JsonViewer = ({ result, }) => {
    const json = result?.data || {};
    const prettyJson = useMemo( () =>
                JSON.stringify(json, null, 2),
            [json]
        );

    const copyJson = async () => { await navigator.clipboard.writeText(prettyJson); };
    const expandAll = () => {
            document.querySelectorAll("[data-json-toggle]").forEach((item) =>
                        item.click()
                );
        };
    const collapseAll = () => {
            document.querySelectorAll("[data-json-toggle]")
                .forEach((item) =>
                        item.click()
                );
        };

    return (
        <div className="glass-card rounded-xl p-3">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-semibold">
                    JSON Output
                </h2>
                <div className="flex gap-3">
                    <button
                        onClick={expandAll}
                        className="rounded-xl border border-blue-500/20 bg-white/5 px-3 py-2"
                    >
                        <FiMaximize2 />
                    </button>
                    <button
                        onClick={collapseAll}
                        className="rounded-xl border border-blue-500/20 bg-white/5 px-3 py-2"
                    >
                        <FiMinimize2 />
                    </button>
                    <button
                        onClick={copyJson}
                        className="rounded-xl bg-blue-600 px-3 py-2"
                    >
                        <FiCopy />
                    </button>
                </div>
            </div>
            <div
                className="max-h-[800px] overflow-auto rounded-xl border border-blue-500/20 bg-black/40 p-3 font-mono text-sm"
            >
                <JsonTreeNode nodeKey="root" value={json} />
            </div>
        </div>
    );
};

export default memo( JsonViewer );