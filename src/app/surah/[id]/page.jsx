import Detail from './components/Detail'

const Page = async ({ params }) => {
  const { id } = await params

  return (
    <div>
      <Detail id={id} />
    </div>
  )
}

export default Page
