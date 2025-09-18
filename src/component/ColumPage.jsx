import React from 'react'

const ColumnPage = () => {
const { status } = useParams();
const titleMap = { todo: "TODO", progress: "Progress", done: "Done" };
return (
<div className="flex justify-center">
    <Column title={titleMap[status]} status={status} />
   </div>
 );
};

export default ColumPage