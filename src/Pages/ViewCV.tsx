import { FunctionComponent } from 'react';
import CV from '../assets/Documents/FeyenFrederik_CV_International.pdf';

const ViewCV: FunctionComponent = () => {
    return (
        <div className="w-full h-[calc(100vh-100px)]">
            <iframe
                src={CV}
                title="CV Viewer"
                className="w-full h-full border-none"
            />
        </div>
    );
};

export default ViewCV;
