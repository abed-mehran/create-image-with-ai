import React, { useEffect, useState } from 'react'
import { httpReq } from '../services/HttpRequests'
import { Flex, Menu } from 'antd';
import { createStyles } from 'antd-style';
const useStyle = createStyles(() => ({
  root: { border: '1px solid #f0f0f0', maxWidth: 600, minWidth:250, height : 500 ,padding: 8, borderRadius: 4 },
  item: { color: '#1677ff' },
}));
const items = [
  {
    key: 'SubMenu',
    label: 'history',
    children: [
      {
        key: 'g1',
        label: 'Item 1',
        type: 'group',
        children: [
          { key: '1', label: 'Option 1' },
          { key: '2', label: 'Option 2' },
          { key: '2', label: 'Option 2' },
          { key: '2', label: 'Option 2' },
          { key: '2', label: 'Option 2' },
          { key: '2', label: 'Option 2' },
        ],
      },
    ],
  },
];
const styles = {
  root: { border: '1px solid #f0f0f0', padding: 8, borderRadius: 4 },
  item: { color: '#1677ff' },
  subMenu: { list: { color: '#fa541c' } },
};
const stylesFn = info => {
  const hasSub = info.props.items?.[0];
  return {
    root: {
      backgroundColor: hasSub ? 'rgba(240,249,255, 0.6)' : 'rgba(255,255,255)',
    },
  };
};
const Navbor= ({userId}) => {
  let [user, setUser] = useState()
  const getUser = async () => {
    // let data = await httpReq(`/${userId}`)
    setUser(data.data)
  }
  useEffect(() => {
    getUser()
    console.log(userId)
  }, [])
//     useEffect(() => {
// console.log(user)
//   }, [user])
  const { styles: classNames } = useStyle();
  const shareProps = {
    classNames,
    items,
  };
  return (
    <div className='navbor'>
      <div className='profile'>
        <img src="image.png" alt="" />
        <p>mehran</p> 
      </div>
      <div>
          <Flex vertical gap="middle">
      {/* <Menu {...shareProps} styles={styles} /> */}
      <Menu mode="inline" {...shareProps} styles={stylesFn} />
    </Flex>
      </div>
      <div className='signUt'>sign ut</div>
    </div>
  )
}

export default Navbor
