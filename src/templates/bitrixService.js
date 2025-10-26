export const sendToBitrix = async (formData, formType) => {
  const WEBHOOK_URL = 'URL БИТРИКС';
  
  try {
    let fields = {
      TITLE: `Новая заявка с сайта (${formType})`,
      SOURCE_ID: 'WEB',
      
    };


    switch(formType) {
      case 'booking':
        fields = {
          ...fields,
          NAME: formData.name,
          PHONE: [{VALUE: formData.phone, VALUE_TYPE: 'WORK'}],
          COMMENTS: `Тип: Бронирование апартаментов\nИмя: ${formData.name}\nТелефон: ${formData.phone}`
        };
        break;
      
      case 'fix-price':
        fields = {
          ...fields,
          NAME: formData.name,
          PHONE: [{VALUE: formData.phone, VALUE_TYPE: 'WORK'}],
          EMAIL: [{VALUE: formData.email, VALUE_TYPE: 'WORK'}],
          COMMENTS: `Тип: Фиксация цены\nИмя: ${formData.name}\nТелефон: ${formData.phone}\nEmail: ${formData.email}\nКомментарий: ${formData.comment || 'Нет комментария'}`
        };
        break;
      
      case 'manager':
        fields = {
          ...fields,
          NAME: formData.name,
          PHONE: [{VALUE: formData.phone, VALUE_TYPE: 'WORK'}],
          COMMENTS: `Тип: Запрос менеджеру\nИмя: ${formData.name}\nТелефон: ${formData.phone}`
        };
        break;
      
      case 'request':
        fields = {
          ...fields,
          NAME: formData.name,
          PHONE: [{VALUE: formData.phone, VALUE_TYPE: 'WORK'}],
          COMMENTS: `Тип: Общая заявка\nИмя: ${formData.name}\nТелефон: ${formData.phone}\nПланировка: ${formData.planning}`
        };
        break;
    }

    const response = await fetch(`${WEBHOOK_URL}crm.lead.add.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields })
    });

    const result = await response.json();

    console.log('Bitrix24 Response:', result);
    
    if (result.error) {
      console.error('Bitrix24 API Error:', result.error_description);
      throw new Error(result.error_description);
    }
    
    return result;
  } catch (error) {
    console.error('Bitrix API error:', error);
    throw error;
  }
};