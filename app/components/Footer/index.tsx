
const Footer = ({footerContent}: {footerContent: string}) => {
  return (
    <div className="flex text-center items-center justify-center mb-4">
        <p className="text-sm text-gray-500">{footerContent}</p>
    </div>
  )
}

export default Footer