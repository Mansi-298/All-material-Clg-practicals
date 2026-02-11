import java.io.*;
import java.util.Scanner;

public class FileReadingExample {
    public static void main(String[] args) {
        
        Scanner sc = new Scanner(System.in);
        BufferedReader objReader = null;
        BufferedWriter objWriter = null;

        try {
            System.out.println("Enter the file name (with path if needed): ");
            String fileName = sc.nextLine();

            System.out.println("Enter a single character as a delimiter (e.g., ; , . : @ !): ");
            String delimiter = sc.nextLine();
            
            // Ensure the delimiter is valid
            if (delimiter.length() != 1 || Character.isLetterOrDigit(delimiter.charAt(0)) || Character.isWhitespace(delimiter.charAt(0))) {
                System.out.println("Invalid delimiter. Please enter a single non-alphanumeric character.");
                return;
            }

            File f = new File(fileName);
            f.createNewFile();

            if (!f.exists() || !f.isFile()) {
                System.out.println("File not found: " + fileName);
                return;
            }

            // Check if the file is empty
            if (f.length() == 0) {
                System.out.println("The file is empty. Please enter data using the delimiter '" + delimiter + "' (e.g., word" + delimiter + "word" + delimiter + "word):");
                objWriter = new BufferedWriter(new FileWriter(f));
                
                String inputData;
                while (true) {
                    inputData = sc.nextLine();
                    if (inputData.equalsIgnoreCase("exit")) {
                        break;
                    }
                    if (isValidInput(inputData, delimiter)) {
                        objWriter.write(inputData);
                        objWriter.newLine();
                    } else {
                        System.out.println("Invalid input! Please ensure words are separated using '" + delimiter + "' without extra spaces. Try again:");
                    }
                }
                objWriter.close();
                System.out.println("Data written to the file.");
            }

            // Reading and displaying the data
            System.out.println("\nReading file contents:");
            String currentLine;
            objReader = new BufferedReader(new FileReader(f));

            while ((currentLine = objReader.readLine()) != null) {
                String[] strArray = currentLine.split("\\" + delimiter);
                for (String str : strArray) {
                    System.out.print(str + " ");
                }
                System.out.println();
            }
        } catch (IOException e) {
            e.printStackTrace();
        } finally {
            try {
                if (objReader != null) objReader.close();
                if (objWriter != null) objWriter.close();
            } catch (IOException ex) {
                ex.printStackTrace();
            }
        }
    }

    // Validation method for user input with custom delimiter
    public static boolean isValidInput(String input, String delimiter) {
        // Escape special characters for regex if needed
        String escapedDelimiter = "\\" + delimiter;
        // Regex to ensure strict word separation using the provided delimiter
        String regex = "^(\\w+" + escapedDelimiter + ")+\\w+$";
        return input.matches(regex);
    }
}
