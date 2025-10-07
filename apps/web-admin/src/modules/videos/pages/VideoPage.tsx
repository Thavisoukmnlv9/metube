import { Main } from "@/layouts/components/main";
import VideoTable from "../components/Table";
import VideoStats from "../components/VideoStats";
import VideoProvider from "../contexts/Provider";
import { VideoDialogs } from "../components/Dialogs";
import { VideoPrimaryButtons } from "../components/PrimaryButtons";
import SearchPage from "../components/Search";

const VideoPage = () => {
    return (
        <VideoProvider>
            <Main>
                <div className="mb-2 flex flex-wrap items-center justify-between space-y-2">
                    <div>
                        <h2 className="text-2xl font-bold tracking-tight">Video Management</h2>
                        <p className="text-muted-foreground">
                            Manage your content video, Featured settings, and usage statistics here.
                        </p>
                    </div>
                <VideoPrimaryButtons />
                </div>
                <VideoStats />
                <SearchPage />
                <div className="flex flex-col sm:flex-row gap-4 mb-6">
                    <div className="relative flex-1">
                        <VideoTable />
                    </div>
                </div>
                <VideoDialogs />
            </Main>
        </VideoProvider>
    );
};

export default VideoPage;
