import React from 'react'

const HeaderBtn = () => {
  return (
    <>
    <div>
                    <ul className='lg:flex sm:hidden text-lg gap-5 items-center justify-center p-5'>
                        <li>
                            <span><MdLoop /></span>
                        </li>
                        <li>
                            <span><CiHeart /></span>
                        </li>
                        <li>
                            <span><LiaShoppingBagSolid /></span>
                        </li>
                        <Link to="/account">
                        <li>
                            <span><IoPerson /></span>
                        </li>
                        </Link>
                    </ul>
                </div>
    </>
  )
}

export default HeaderBtn