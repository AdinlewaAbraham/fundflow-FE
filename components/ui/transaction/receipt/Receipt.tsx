import { View, Platform, ScrollView, ToastAndroid, Alert } from 'react-native';
import React, { useMemo, useRef, useState } from 'react';
import ViewShot from 'react-native-view-shot';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { FileTypeSelectorBottomSheet } from './FileTypeSelectorBottomSheet';
import { Transaction } from '@/interface';
import withErrorAndLoading from '@/hoc/withErrorAndLoading';
import { formatBalanceAmount } from '@/utils';
import ReceiptItem from '../../ReceiptItem';
import useTheme from '@/hooks/useTheme';
import { Text } from '@/components/Text';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import * as Print from 'expo-print';
import Button from '@/components/Button';
import * as MediaLibrary from 'expo-media-library';
import Spacing from '@/constants/Spacing';

export type ReceiptField = { title: string; content: string | undefined };

type Props = {
  transactionDetails: Transaction | undefined;
};

const formatDate = (transactionDate: Date | undefined) => {
  if (!transactionDate) {
    return '';
  }
  const date = new Date(transactionDate);

  const day = date.getDate();
  const month = date.toLocaleString('default', { month: 'short' });
  const year = date.getFullYear();
  const time = date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });

  return `${day}-${month}-${year}  ${time.toLowerCase()}`;
};

type ExportType = 'download' | 'share';

const Receipt: React.FC<Props> = ({ transactionDetails }) => {
  const shooter = useRef<any>();
  const receiptFileTypeBottomSheetRef = useRef<BottomSheetModal>(null);
  const [exportType, setExportType] = useState<ExportType | null>(null);

  const exportOptions = [
    { title: 'PDF', value: 'pdf' },
    { title: 'Image', value: 'image' },
  ];

  const receiptFields: ReceiptField[] = [
    {
      title: 'Transaction Date',
      content: transactionDetails?.timestamp ? formatDate(new Date(parseInt(transactionDetails.timestamp))) : '',
    },
    {
      title: 'Debit Account',
      content: transactionDetails?.sender.username,
    },
    {
      title: 'Credit Account',
      content: transactionDetails?.recipient.username,
    },
    {
      title: 'Narration',
      content: transactionDetails?.narration,
    },
    {
      title: 'Amount',
      content: formatBalanceAmount(transactionDetails?.amount ?? 0),
    },
    {
      title: 'Charge',
      content: formatBalanceAmount(transactionDetails?.charge ?? 0),
    },
    {
      title: 'Status',
      content: transactionDetails?.status,
    },
  ];

  const generateHtmlContent = (fields: ReceiptField[]) => {
    let htmlContent = '<html><head><style>';
    htmlContent += `
      body { font-family: Arial, sans-serif; padding: 20px; background-color: #E2EEFF; color: #171717; }
      h1 { text-align: center; color: #171717; }
      table { width: 100%; border-collapse: collapse; margin-top: 20px; }
      table, th, td { border: 1px solid #ddd; }
      th, td { padding: 10px; text-align: left; }
      .footer { text-align: center; margin-top: 50px; font-size: 12px; }
    `;
    htmlContent += '</style></head><body>';
    htmlContent += '<h1>Transaction Receipt</h1>';
    htmlContent += '<table>';
    fields.forEach((field) => {
      htmlContent += `<tr><th>${field.title}</th><td>${field.content}</td></tr>`;
    });
    htmlContent += '</table>';
    htmlContent += `
      <div class="footer">
        For any other assistance, kindly visit https://zfintech.com or contact us on help@zfintech.com
        <br />© zfintech Technologies Inc. All Rights Reserved.
      </div>`;
    htmlContent += '</body></html>';
    return htmlContent;
  };

  const htmlContent = useMemo(() => generateHtmlContent(receiptFields), [receiptFields]);

  const createReceiptPDF = async () => {
    const { uri } = await Print.printToFileAsync({ html: htmlContent });
    return uri;
  };

  const createReceiptImage = async () => {
    const uri = await shooter.current.capture();
    return uri;
  };

  const downloadReceipt = async (uri: string, isPDF: boolean) => {
    const fileName = `receipt_${new Date().getTime()}${isPDF ? '.pdf' : '.jpg'}`;
    const fileUri = FileSystem.documentDirectory + fileName;

    try {
      let localUri: string;

      if (uri.startsWith('file://')) {
        await FileSystem.copyAsync({
          from: uri,
          to: fileUri,
        });
        localUri = fileUri;
      } else {
        const result = await FileSystem.downloadAsync(uri, fileUri);
        localUri = result.uri;
      }

      if (Platform.OS === 'android') {
        const { status } = await MediaLibrary.requestPermissionsAsync();
        if (status !== 'granted') {
          return;
        }

        const asset = await MediaLibrary.createAssetAsync(localUri);
        const album = await MediaLibrary.getAlbumAsync('Download');
        if (album == null) {
          await MediaLibrary.createAlbumAsync('Download', asset, false);
        } else {
          await MediaLibrary.addAssetsToAlbumAsync([asset], album, false);
        }

        ToastAndroid.showWithGravityAndOffset(
          'Receipt saved to Downloads',
          ToastAndroid.LONG,
          ToastAndroid.BOTTOM,
          25,
          50
        );
      } else if (Platform.OS === 'ios') {
        if (await Sharing.isAvailableAsync()) {
          await Sharing.shareAsync(localUri, {
            mimeType: isPDF ? 'application/pdf' : 'image/jpeg',
            dialogTitle: 'Save Receipt',
          });
        }
      }

    } catch (error) {
      console.error('Error saving receipt:', error);
      if (Platform.OS === 'android') {
        ToastAndroid.show('Failed to save receipt', ToastAndroid.SHORT);
      }
    } finally {
      try {
        await FileSystem.deleteAsync(fileUri);
      } catch (error) {
        console.error('Error deleting temporary file:', error);
      }
    }
  };

  const shareReceipt = async (uri: string) => {
    try {
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(uri, {
          dialogTitle: 'Transfer Receipt',
          mimeType: 'application/pdf',
          UTI: 'public.pdf',
        });
      } else {
        Alert.alert('Error Sharing', 'Sharing is not available on this platform');
      }
    } catch (error) {
      console.error('Error sharing receipt:', error);
    }
  };

  const onSelectExportFileType = async (fileType: string) => {
    receiptFileTypeBottomSheetRef.current?.close();

    try {
      const isPDF = fileType === 'pdf';
      const receiptFile = await (isPDF ? createReceiptPDF() : createReceiptImage());

      if (exportType === 'download') {
        await downloadReceipt(receiptFile, isPDF);
      } else if (exportType === 'share') {
        await shareReceipt(receiptFile);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onExportTypeClick = (type: ExportType) => {
    receiptFileTypeBottomSheetRef.current?.present();
    setExportType(type);
  };

  const { colors } = useTheme();

  if (!transactionDetails)
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>could not get the transaction</Text>
      </View>
    );

  return (
    <View style={{ flex: 1, padding: Spacing.lg }}>
      <ScrollView>
        <ViewShot style={{ flex: 1, backgroundColor: colors.background }} ref={(ref) => (shooter.current = ref)}>
          <View
            style={{
              backgroundColor: colors.primaryLight,
              marginTop: 30,
              paddingVertical: 10,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text>TRANSACTION RECEIPT</Text>
          </View>

          {receiptFields.map((receiptField) => (
            <ReceiptItem {...receiptField} key={receiptField.title} />
          ))}

          <View
            style={{
              backgroundColor: colors.primaryLight,
              marginTop: 80,
              paddingVertical: 10,
              paddingHorizontal: 10,
            }}
          >
            <Text
              style={{
                fontSize: 12,
              }}
            >
              For any other assistance, kindly visit https://zfintech.com or contact us on help@zfintech.com{' '}
            </Text>
            <Text
              style={{
                fontSize: 12,
                paddingTop: 15,
              }}
            >
              © zfintech Technologies Inc. All Rights Reserved.
            </Text>
          </View>
        </ViewShot>
        <View
          style={{
            flexDirection: 'row',
            marginTop: Spacing.xl,
            width: '100%',
            gap: Spacing.lg,
          }}
        >
          <View style={{ flex: 1 }}>
            <Button
              onPress={() => onExportTypeClick('share')}
              style={{
                backgroundColor: colors.mutedContainer,
              }}
              textColor={colors.onBackground}
            >
              Share
            </Button>
          </View>
          <View style={{ flex: 1 }}>
            <Button
              onPress={() => onExportTypeClick('download')}
              style={{
                backgroundColor: colors.primary,
              }}
              mode="contained"
            >
              Download
            </Button>
          </View>
        </View>
      </ScrollView>

      <FileTypeSelectorBottomSheet
        ref={receiptFileTypeBottomSheetRef}
        onSelectExportFileType={onSelectExportFileType}
        exportOptions={exportOptions}
      />
    </View>
  );
};

export default withErrorAndLoading(Receipt);
