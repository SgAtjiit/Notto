export const addQuery = async (req,res)=>{
    try {
        const { area_num, bedRoom_num, bathroom_num, balcony_num, facing, age, location } = req.body;
    } catch (error) {
        console.log(`Error:${error}`);
    }
}